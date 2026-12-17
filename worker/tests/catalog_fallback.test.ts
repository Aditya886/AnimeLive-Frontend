import { beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../src/index';
import { resetAniListClientStateForTests } from '../src/services/anilist';
import { resetKitsuCacheForTests } from '../src/services/kitsu';
import type { Env, WorkerExecutionContext } from '../src/types/env';

const TEST_ENV: Env = {
  SUPABASE_URL: 'https://test-proj.supabase.co',
  SUPABASE_ANON_KEY: 'test-anon-key',
  ANILIST_GRAPHQL_URL: 'https://graphql.anilist.co',
  CORS_ORIGINS: 'https://animelive.cc',
};

const execCtx: WorkerExecutionContext = {
  waitUntil: () => {},
  passThroughOnException: () => {},
};

describe('Provider-independent catalog & AniList 403 resilience', () => {
  beforeEach(() => {
    resetAniListClientStateForTests();
    resetKitsuCacheForTests();
  });

  it('does not retry permanent AniList 403 and falls back to Kitsu', async () => {
    let anilistCalls = 0;
    const spy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (url.includes('graphql.anilist.co')) {
        anilistCalls += 1;
        return new Response('You have been manually blocked.', { status: 403 });
      }
      if (url.includes('kitsu.io/api/edge/mappings')) {
        return new Response(
          JSON.stringify({
            data: [{ relationships: { item: { data: { id: '12', type: 'anime' } } } }],
            included: [{ id: '12', type: 'anime', attributes: {} }],
          }),
          { status: 200 },
        );
      }
      if (url.includes('kitsu.io/api/edge/anime/12?include=categories')) {
        return new Response(
          JSON.stringify({
            data: {
              id: '12',
              type: 'anime',
              attributes: {
                canonicalTitle: 'One Piece',
                titles: { en: 'One Piece', en_jp: 'One Piece', ja_jp: 'ワンピース' },
                synopsis: 'Pirate adventure.',
                subtype: 'TV',
                status: 'current',
                episodeCount: 1100,
                episodeLength: 24,
                averageRating: '83.5',
                userCount: 500000,
                startDate: '1999-10-20',
                nsfw: false,
                posterImage: { large: 'https://media.kitsu.app/poster.jpg' },
                coverImage: null,
              },
            },
            included: [{ id: '1', type: 'categories', attributes: { title: 'Action' } }],
          }),
          { status: 200 },
        );
      }
      return new Response('{}', { status: 404 });
    });

    try {
      const r1 = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21'),
        TEST_ENV,
        execCtx,
      );
      expect(r1.status).toBe(200);
      const b1 = (await r1.json()) as Record<string, unknown>;
      expect(b1).toMatchObject({
        id: 21,
        format: 'TV',
        status: 'RELEASING',
        episodes: 1100,
        averageScore: 84,
        season: 'FALL',
        seasonYear: 1999,
        genres: ['Action'],
        sourceProvider: 'kitsu',
      });
      expect(anilistCalls).toBe(1);

      // Second request during 403 cooldown must NOT hit AniList again
      const r2 = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21'),
        TEST_ENV,
        execCtx,
      );
      expect(r2.status).toBe(200);
      expect(anilistCalls).toBe(1);
    } finally {
      spy.mockRestore();
    }
  });

  it('respects 429 Retry-After without hammering AniList and deduplicates concurrent requests', async () => {
    let anilistCalls = 0;
    const spy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (url.includes('graphql.anilist.co')) {
        anilistCalls += 1;
        return new Response('rate limited', {
          status: 429,
          headers: { 'Retry-After': '60', 'X-RateLimit-Remaining': '0' },
        });
      }
      if (url.includes('kitsu.io/api/edge/mappings')) {
        return new Response(JSON.stringify({ data: [] }), { status: 200 });
      }
      return new Response('{}', { status: 404 });
    });

    try {
      const [a, b] = await Promise.all([
        worker.fetch(new Request('https://api.animelive.cc/api/v1/anime/99'), TEST_ENV, execCtx),
        worker.fetch(new Request('https://api.animelive.cc/api/v1/anime/99'), TEST_ENV, execCtx),
      ]);
      expect(a.status).toBe(502);
      expect(b.status).toBe(502);
      expect(anilistCalls).toBe(1);
    } finally {
      spy.mockRestore();
    }
  });

  it('falls back to Kitsu episodes when AniZip and AniList fail', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
      if (url.includes('api.ani.zip')) {
        return new Response('err', { status: 503 });
      }
      if (url.includes('graphql.anilist.co')) {
        return new Response('You have been manually blocked.', { status: 403 });
      }
      if (url.includes('kitsu.io/api/edge/mappings')) {
        return new Response(
          JSON.stringify({
            data: [{ relationships: { item: { data: { id: '55', type: 'anime' } } } }],
          }),
          { status: 200 },
        );
      }
      if (url.includes('kitsu.io/api/edge/anime/55/episodes')) {
        return new Response(
          JSON.stringify({
            data: [
              {
                id: '101',
                type: 'episodes',
                attributes: { number: 1, canonicalTitle: 'Pilot', length: 24 },
              },
            ],
          }),
          { status: 200 },
        );
      }
      return new Response('{}', { status: 404 });
    });

    try {
      const res = await worker.fetch(
        new Request('https://api.animelive.cc/api/v1/anime/21/episodes'),
        TEST_ENV,
        execCtx,
      );
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({
        episodes: [
          {
            number: 1,
            title: 'Pilot',
            thumbnail: null,
            airedAt: null,
            duration: 24,
            filler: false,
            recap: false,
          },
        ],
      });
    } finally {
      spy.mockRestore();
    }
  });
});
