import type { Env } from '../types/env';

export class AniListUpstreamError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly permanent: boolean,
  ) {
    super(message);
    this.name = 'AniListUpstreamError';
  }
}

interface CacheEntry {
  status: number;
  body: string;
  fetchedAt: number;
}

const FRESH_TTL_MS = 5 * 60 * 1000;
const STALE_TTL_MS = 60 * 60 * 1000;
const BLOCK_COOLDOWN_MS = 15 * 60 * 1000;

const cache = new Map<string, CacheEntry>();
const inflight = new Map<string, Promise<{ status: number; body: string }>>();
let blockedUntil = 0;
let rateLimitedUntil = 0;

export function resetAniListClientStateForTests(): void {
  cache.clear();
  inflight.clear();
  blockedUntil = 0;
  rateLimitedUntil = 0;
}

function parseRetryAfterMs(header: string | null): number {
  if (!header) return 0;
  const trimmed = header.trim();
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed) * 1000;
  }
  const ts = Date.parse(trimmed);
  if (Number.isFinite(ts)) {
    return Math.max(0, ts - Date.now());
  }
  return 0;
}

function updateRateLimitWindow(headers: Headers): void {
  const remaining = headers.get('X-RateLimit-Remaining');
  const reset = headers.get('X-RateLimit-Reset');
  if (remaining === '0' && reset && /^\d+$/.test(reset.trim())) {
    const resetMs = Number(reset.trim()) * 1000;
    if (resetMs > Date.now()) {
      rateLimitedUntil = Math.max(rateLimitedUntil, resetMs);
    }
  }
}

export async function queryAniList(
  env: Env,
  query: string,
  variables: Record<string, unknown> = {},
): Promise<{ status: number; body: string }> {
  const key = JSON.stringify({ query, variables });
  const now = Date.now();
  const cached = cache.get(key);
  if (cached && now - cached.fetchedAt < FRESH_TTL_MS) {
    return { status: cached.status, body: cached.body };
  }

  if (now < blockedUntil) {
    if (cached && now - cached.fetchedAt < STALE_TTL_MS) {
      return { status: cached.status, body: cached.body };
    }
    throw new AniListUpstreamError('AniList blocked (cooldown active)', 403, true);
  }

  if (now < rateLimitedUntil) {
    if (cached && now - cached.fetchedAt < STALE_TTL_MS) {
      return { status: cached.status, body: cached.body };
    }
    throw new AniListUpstreamError('AniList rate limited (cooldown active)', 429, false);
  }

  const pending = inflight.get(key);
  if (pending) return pending;

  const endpoint = (env.ANILIST_GRAPHQL_URL || 'https://graphql.anilist.co').replace(
    /\/+$/,
    '',
  );

  const reqPromise = (async () => {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'AnimeLive-API/1.0',
      },
      body: JSON.stringify({ query, variables }),
    });
    updateRateLimitWindow(res.headers);
    const body = await res.text();

    // Permanent 403 block: do NOT retry; trip cooldown and fail fast.
    if (res.status === 403) {
      blockedUntil = Date.now() + BLOCK_COOLDOWN_MS;
      if (cached && Date.now() - cached.fetchedAt < STALE_TTL_MS) {
        return { status: cached.status, body: cached.body };
      }
      throw new AniListUpstreamError(
        `AniList 403: ${body.slice(0, 200)}`,
        403,
        true,
      );
    }

    if (res.status === 429) {
      const waitMs = parseRetryAfterMs(res.headers.get('Retry-After')) || 60_000;
      rateLimitedUntil = Date.now() + waitMs;
      if (cached && Date.now() - cached.fetchedAt < STALE_TTL_MS) {
        return { status: cached.status, body: cached.body };
      }
      throw new AniListUpstreamError('AniList 429 rate limited', 429, false);
    }

    if (!res.ok) {
      if (cached && Date.now() - cached.fetchedAt < STALE_TTL_MS) {
        return { status: cached.status, body: cached.body };
      }
      throw new AniListUpstreamError(`AniList ${res.status}`, res.status, false);
    }

    cache.set(key, { status: res.status, body, fetchedAt: Date.now() });
    return { status: res.status, body };
  })().finally(() => {
    inflight.delete(key);
  });

  inflight.set(key, reqPromise);
  return reqPromise;
}
