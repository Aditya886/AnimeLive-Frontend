import { beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../src/index';
import { resetAniListClientStateForTests } from '../src/services/anilist';
import type { Env, WorkerExecutionContext } from '../src/types/env';

const TEST_ENV: Env = {
  SUPABASE_URL: 'https://test-proj.supabase.co',
  SUPABASE_ANON_KEY: 'test-anon-key',
  ANILIST_GRAPHQL_URL: 'https://graphql.anilist.co',
  CORS_ORIGINS: 'https://animelive.cc,https://www.animelive.cc',
  APP_VERSION: '1.0.0-test',
};

const execCtx: WorkerExecutionContext = {
  waitUntil: () => {},
  passThroughOnException: () => {},
};

function b64url(input: Uint8Array | string): string {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : input;
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function createTestJwtPair(sub = 'user-123', expOffsetSec = 3600) {
  const keyPair = await crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['sign', 'verify'],
  );
  const jwk = (await crypto.subtle.exportKey('jwk', keyPair.publicKey)) as JsonWebKey & {
    kid?: string;
    alg?: string;
  };
  jwk.kid = 'test-kid-1';
  jwk.alg = 'RS256';

  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid: 'test-kid-1' }));
  const now = Math.floor(Date.now() / 1000);
  const payload = b64url(
    JSON.stringify({
      sub,
      iss: `${TEST_ENV.SUPABASE_URL}/auth/v1`,
      aud: 'authenticated',
      exp: now + expOffsetSec,
      iat: now,
    }),
  );
  const signingInput = new TextEncoder().encode(`${header}.${payload}`);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', keyPair.privateKey, signingInput);
  return {
    token: `${header}.${payload}.${b64url(new Uint8Array(sig))}`,
    jwk,
  };
}

describe('AnimeLive Cloudflare Worker', () => {
  beforeEach(() => {
    resetAniListClientStateForTests();
  });
  it('serves health, root health, version, and JSON 404', async () => {
    const h1 = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/health'),
      TEST_ENV,
      execCtx,
    );
    expect(h1.status).toBe(200);
    expect(await h1.json()).toMatchObject({ status: 'ok', version: '1.0.0-test' });

    const h2 = await worker.fetch(
      new Request('https://api.animelive.cc/health'),
      TEST_ENV,
      execCtx,
    );
    expect(h2.status).toBe(200);
    expect(await h2.json()).toMatchObject({ status: 'ok', message: 'we are alive bois' });

    const v = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/version'),
      TEST_ENV,
      execCtx,
    );
    expect(v.status).toBe(200);
    expect(await v.json()).toMatchObject({ version: '1.0.0-test' });

    const nf = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/does-not-exist'),
      TEST_ENV,
      execCtx,
    );
    expect(nf.status).toBe(404);
    expect(await nf.json()).toEqual({ error: 'not found' });
  });

  it('enforces CORS allowlist on OPTIONS and GET', async () => {
    const okOpt = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/favorites', {
        method: 'OPTIONS',
        headers: { Origin: 'https://animelive.cc' },
      }),
      TEST_ENV,
      execCtx,
    );
    expect(okOpt.status).toBe(204);
    expect(okOpt.headers.get('Access-Control-Allow-Origin')).toBe('https://animelive.cc');
    expect(okOpt.headers.get('Access-Control-Allow-Methods')).toContain('PATCH');

    const badOpt = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/favorites', {
        method: 'OPTIONS',
        headers: { Origin: 'https://evil.example' },
      }),
      TEST_ENV,
      execCtx,
    );
    expect(badOpt.status).toBe(204);
    expect(badOpt.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });

  it('disables /api/v1/proxy and /api/v1/download with 410 Gone', async () => {
    const p = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/proxy?url=https://example.com/a.m3u8'),
      TEST_ENV,
      execCtx,
    );
    expect(p.status).toBe(410);

    const d = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/download?url=https://example.com/a.mp4'),
      TEST_ENV,
      execCtx,
    );
    expect(d.status).toBe(410);
  });

  it('rejects unauthenticated, malformed, and expired JWT requests with 401', async () => {
    const { token: expired } = await createTestJwtPair('user-1', -60);
    for (const auth of ['', 'Basic abc', 'Bearer not.a.jwt', `Bearer ${expired}`]) {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/favorites', {
          headers: auth ? { Authorization: auth } : {},
        }),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(401);
    }
  });

  it('forwards valid user JWT + anonKey to Supabase RLS for account, comments, sync, and admin', async () => {
    const { token, jwk } = await createTestJwtPair('user-abc');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (url.includes('/.well-known/jwks.json')) {
        return new Response(JSON.stringify({ keys: [jwk] }), { status: 200 });
      }
      if (url.includes('/rest/v1/favorites') && (!init?.method || init.method === 'GET')) {
        const hdrs = new Headers(init?.headers);
        expect(hdrs.get('Authorization')).toBe(`Bearer ${token}`);
        expect(hdrs.get('apikey')).toBe(TEST_ENV.SUPABASE_ANON_KEY);
        return new Response(JSON.stringify([{ media_id: 21, media_type: 'anime' }]), {
          status: 200,
        });
      }
      if (url.includes('/rest/v1/favorites') && init?.method === 'POST') {
        const body = JSON.parse(String(init.body)) as Array<{ user_id: string; media_id: number }>;
        expect(body[0].user_id).toBe('user-abc');
        expect(body[0].media_id).toBe(21);
        return new Response(null, { status: 201 });
      }
      if (url.includes('/rest/v1/anime_comments') && (!init?.method || init.method === 'GET')) {
        return new Response(
          JSON.stringify([
            {
              id: '11111111-1111-1111-1111-111111111111',
              anime_id: '21',
              user_id: 'user-abc',
              parent_id: null,
              content: 'Great episode',
              is_deleted: false,
              created_at: '2026-12-17T00:00:00Z',
              updated_at: '2026-12-17T00:00:00Z',
            },
          ]),
          { status: 200, headers: { 'Content-Range': '0-0/1' } },
        );
      }
      if (url.includes('/rest/v1/profiles')) {
        return new Response(
          JSON.stringify([{ id: 'user-abc', username: 'alice', display_name: 'Alice', avatar_url: null }]),
          { status: 200 },
        );
      }
      if (url.includes('/rest/v1/user_settings')) {
        return new Response(JSON.stringify([]), { status: 200 });
      }
      if (url.includes('/rest/v1/rpc/is_admin')) {
        return new Response('false', { status: 200 });
      }
      if (url.includes('graphql.anilist.co')) {
        return new Response(JSON.stringify({ data: { Media: { id: 21 } } }), { status: 200 });
      }
      return new Response('[]', { status: 200 });
    });

    try {
      // GET favorites
      const favGet = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/favorites', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        TEST_ENV,
        execCtx,
      );
      expect(favGet.status).toBe(200);
      expect(await favGet.json()).toEqual({
        favorites: [{ media_id: 21, media_type: 'anime' }],
      });

      // POST favorites (must ignore attacker user_id in body)
      const favPost = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/favorites', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ mediaId: 21, mediaType: 'anime', user_id: 'attacker' }),
        }),
        TEST_ENV,
        execCtx,
      );
      expect(favPost.status).toBe(200);

      // GET comments with pagination
      const comm = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21/comments?page=1&limit=10&sort=oldest'),
        TEST_ENV,
        execCtx,
      );
      expect(comm.status).toBe(200);
      const commJson = (await comm.json()) as { total_count: number; comments: Array<{ author: { username: string } }> };
      expect(commJson.total_count).toBe(1);
      expect(commJson.comments[0].author.username).toBe('alice');

      // Invalid comment replies UUID -> 400
      const badReplies = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/comments/not-a-uuid/replies'),
        TEST_ENV,
        execCtx,
      );
      expect(badReplies.status).toBe(400);

      // Sync status
      const sync = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/sync', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        TEST_ENV,
        execCtx,
      );
      expect(sync.status).toBe(200);
      expect(await sync.json()).toMatchObject({
        mal: { configured: false, connected: false },
        anilist: { configured: false, connected: false },
      });

      // Admin gate denies non-admin with 403
      const admin = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/admin/stats', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        TEST_ENV,
        execCtx,
      );
      expect(admin.status).toBe(403);

      // Catalog AniList
      const anime = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21'),
        TEST_ENV,
        execCtx,
      );
      expect(anime.status).toBe(200);
      expect(anime.headers.get('Cache-Control')).toBe('public, max-age=300');
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('sends User-Agent to AniList and handles upstream errors, GraphQL errors, and malformed JSON', async () => {
    resetAniListClientStateForTests();
    // 1. Success + User-Agent header check
    const okSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      const headers = new Headers(init?.headers);
      expect(headers.get('User-Agent')).toContain('AnimeLive-API');
      return new Response(JSON.stringify({ data: { Media: { id: 21, title: { romaji: 'ONE PIECE' } } } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });
    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(200);
      expect(await res.json()).toMatchObject({ id: 21, title: { romaji: 'ONE PIECE' } });
    } finally {
      okSpy.mockRestore();
    }

    // 2. Non-200 upstream HTTP error (e.g., 403 WAF block) -> 502
    resetAniListClientStateForTests();
    const errSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('Forbidden', { status: 403 }),
    );
    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(502);
      expect(await res.json()).toEqual({ error: 'failed to fetch anime metadata' });
    } finally {
      errSpy.mockRestore();
    }

    // 3. Malformed JSON from upstream -> 502 without throwing
    const badJsonSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('<html>Bad Gateway</html>', { status: 200 }),
    );
    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(502);
      expect(await res.json()).toEqual({ error: 'failed to fetch anime metadata' });
    } finally {
      badJsonSpy.mockRestore();
    }

    // 4. GraphQL 404 error -> 404
    resetAniListClientStateForTests();
    const gqlNotFoundSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ errors: [{ status: 404, message: 'Not Found.' }] }), {
        status: 200,
      }),
    );
    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/99999999'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(404);
      expect(await res.json()).toEqual({ error: 'anime not found' });
    } finally {
      gqlNotFoundSpy.mockRestore();
    }

    // 5. Network/timeout failure -> 502
    const netErrSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network timeout'));
    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(502);
      expect(await res.json()).toEqual({ error: 'failed to fetch anime metadata' });
    } finally {
      netErrSpy.mockRestore();
    }
  });

  it('returns top-level Server[] array from GET /api/v1/servers and preserves fields', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          data: [
            {
              url: 'https://cdn.example.com/master.m3u8',
              audio: 'sub',
              resolution: '1080p',
              subtitles: [
                { url: '/subs/en.vtt', lang: 'en', label: 'English' },
              ],
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/servers?animeId=21&episode=1&lang=sub'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(Array.isArray(body)).toBe(true);
      expect(body).toEqual([
        {
          name: 'Yuzu',
          provider: 'zenbu',
          lang: 'sub',
          sources: [
            {
              url: 'https://cdn.example.com/master.m3u8',
              type: 'hls',
              quality: '1080p',
              subtitles: [
                {
                  url: 'https://zen-bu.cc/subs/en.vtt',
                  lang: 'en',
                  label: 'English',
                },
              ],
              verification: 'direct',
            },
          ],
        },
      ]);
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('returns empty top-level array [] from GET /api/v1/servers when no servers match', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true, data: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/servers?animeId=21&episode=1&lang=dub'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(Array.isArray(body)).toBe(true);
      expect(body).toEqual([]);
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('reports provider health statuses and enforces auth + secret configuration on POST /api/v1/playback-token', async () => {
    const healthRes = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/providers/health', {
        headers: { Origin: 'https://animelive.cc' },
      }),
      TEST_ENV,
      execCtx,
    );
    expect(healthRes.status).toBe(200);
    const healthJson = (await healthRes.json()) as {
      providers: Array<{ providerId: string; authorizationStatus: string }>;
    };
    const byId = Object.fromEntries(
      healthJson.providers.map((p) => [p.providerId, p.authorizationStatus]),
    );
    expect(byId.zenbu).toBe('unsupported');
    expect(byId.mux).toBe('unconfigured');
    expect(byId['cloudflare-stream']).toBe('unconfigured');

    // Unauthenticated playback-token request returns 401
    const unauth = await worker.fetch(
      new Request('https://api.animelive.cc/api/v1/playback-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ providerId: 'mux', playbackId: 'abc123' }),
      }),
      TEST_ENV,
      execCtx,
    );
    expect(unauth.status).toBe(401);
  });
});
