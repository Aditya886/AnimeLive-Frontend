import { describe, expect, it, vi } from 'vitest';
import {
  RATE_LIMITED_STREAM_MESSAGE,
  SUBTITLE_UNAVAILABLE_MESSAGE,
  buildHlsTransportPlan,
  extractHlsRetryAfterMs,
  getHlsLoadPolicies,
  isRateLimitedHlsError,
  isSubtitleUnavailable,
  isTerminalHlsStatus,
  parseRetryAfterMs,
  probeDirectSubtitleAccess,
  resetSubtitleAvailabilityCache,
  resolveSubtitleUrl,
} from '../watchBufferPolicy';

describe('watchBufferPolicy rate-limit & transport helpers', () => {
  it('treats HTTP 429 as terminal in hls.js load policies', () => {
    expect(isTerminalHlsStatus(429)).toBe(true);
    expect(isRateLimitedHlsError({ response: { code: 429 } })).toBe(true);
    expect(isRateLimitedHlsError({ response: { status: 429 } })).toBe(true);
    expect(isRateLimitedHlsError({ response: { code: 503 } })).toBe(false);

    const policies = getHlsLoadPolicies() as Record<
      string,
      { default: { errorRetry: { shouldRetry: (...args: unknown[]) => boolean } } }
    >;
    expect(
      policies.manifestLoadPolicy.default.errorRetry.shouldRetry(
        {},
        0,
        false,
        { code: 429 },
      ),
    ).toBe(false);
    expect(
      policies.fragLoadPolicy.default.errorRetry.shouldRetry(
        {},
        0,
        false,
        { code: 429 },
      ),
    ).toBe(false);
  });

  it('parses Retry-After seconds and HTTP-date headers', () => {
    expect(parseRetryAfterMs('45')).toBe(45_000);
    expect(parseRetryAfterMs('0')).toBe(0);
    expect(parseRetryAfterMs('')).toBeNull();
    expect(parseRetryAfterMs('invalid-date')).toBeNull();

    const now = Date.UTC(2026, 11, 17, 12, 0, 0);
    const futureDate = new Date(now + 12_000).toUTCString();
    expect(parseRetryAfterMs(futureDate, now)).toBe(12_000);

    expect(
      extractHlsRetryAfterMs({
        networkDetails: {
          getResponseHeader: (name: string) =>
            name === 'Retry-After' ? '30' : null,
        },
      }),
    ).toBe(30_000);

    expect(
      extractHlsRetryAfterMs({
        response: {
          headers: new Headers({ 'Retry-After': '15' }),
        },
      }),
    ).toBe(15_000);
  });

  it('skips /api/v1/proxy for direct sources and preserves proxy fallback for others', () => {
    const directUrl = 'https://cdn.example.com/master.m3u8';
    const proxiedUrl = `https://api.animelive.cc/api/v1/proxy?url=${encodeURIComponent(directUrl)}`;

    expect(buildHlsTransportPlan(directUrl, proxiedUrl, 'direct')).toEqual([
      directUrl,
    ]);
    expect(buildHlsTransportPlan(directUrl, proxiedUrl, 'proxy')).toEqual([
      proxiedUrl,
      directUrl,
    ]);
    expect(buildHlsTransportPlan(directUrl, proxiedUrl, undefined)).toEqual([
      proxiedUrl,
      directUrl,
    ]);
  });

  it('exposes the expected rate-limit user message', () => {
    expect(RATE_LIMITED_STREAM_MESSAGE).toBe(
      'This streaming provider is temporarily rate-limited. Please try again later.',
    );
  });

  it('uses original URL for direct subtitles without custom headers and skips /api/v1/proxy', () => {
    const rawSubUrl = 'https://cdn.example.com/subs/track_0_CR_English_eng.vtt';
    const proxiedSubUrl = `https://api.animelive.cc/api/v1/proxy?url=${encodeURIComponent(rawSubUrl)}`;

    const resolved = resolveSubtitleUrl(rawSubUrl, {
      verification: 'direct',
      headers: {},
      proxiedUrl: proxiedSubUrl,
    });
    expect(resolved).toEqual({
      url: rawSubUrl,
      direct: true,
      reason: null,
    });
    expect(resolved.url).not.toContain('/api/v1/proxy');
  });

  it('disables direct subtitles that require custom provider headers and preserves proxy for non-direct sources', () => {
    const rawSubUrl = 'https://cdn.example.com/subs/en.vtt';
    const proxiedSubUrl = `https://api.animelive.cc/api/v1/proxy?url=${encodeURIComponent(rawSubUrl)}`;

    expect(
      resolveSubtitleUrl(rawSubUrl, {
        verification: 'direct',
        headers: { Referer: 'https://provider.example/' },
        proxiedUrl: proxiedSubUrl,
      }),
    ).toEqual({
      url: null,
      direct: false,
      reason: 'requires-headers',
    });

    expect(
      resolveSubtitleUrl(rawSubUrl, {
        verification: 'proxy',
        headers: { Referer: 'https://provider.example/' },
        proxiedUrl: proxiedSubUrl,
      }),
    ).toEqual({
      url: proxiedSubUrl,
      direct: false,
      reason: null,
    });
  });

  it('handles HTTP 403, 404, and CORS errors without retrying or affecting video transport', async () => {
    resetSubtitleAvailabilityCache();

    expect(SUBTITLE_UNAVAILABLE_MESSAGE).toBe(
      'This subtitle is currently unavailable.',
    );

    const okUrl = 'https://cdn.example.com/ok.vtt';
    const okFetch = vi
      .fn()
      .mockResolvedValue(new Response('WEBVTT\n\n', { status: 200 }));
    await expect(
      probeDirectSubtitleAccess(okUrl, {
        fetchImpl: okFetch as unknown as typeof fetch,
      }),
    ).resolves.toBe(true);
    expect(isSubtitleUnavailable(okUrl)).toBe(false);

    // 403 Forbidden -> marked unavailable, no automatic retry on subsequent probe
    const url403 = 'https://cdn.example.com/sub-403.vtt';
    const fetch403 = vi
      .fn()
      .mockResolvedValue(new Response('Forbidden', { status: 403 }));
    await expect(
      probeDirectSubtitleAccess(url403, {
        fetchImpl: fetch403 as unknown as typeof fetch,
      }),
    ).resolves.toBe(false);
    expect(isSubtitleUnavailable(url403)).toBe(true);
    await expect(
      probeDirectSubtitleAccess(url403, {
        fetchImpl: fetch403 as unknown as typeof fetch,
      }),
    ).resolves.toBe(false);
    expect(fetch403).toHaveBeenCalledTimes(1);

    // 404 Not Found -> marked unavailable, no retry
    const url404 = 'https://cdn.example.com/sub-404.vtt';
    const fetch404 = vi
      .fn()
      .mockResolvedValue(new Response('Not Found', { status: 404 }));
    await expect(
      probeDirectSubtitleAccess(url404, {
        fetchImpl: fetch404 as unknown as typeof fetch,
      }),
    ).resolves.toBe(false);
    expect(isSubtitleUnavailable(url404)).toBe(true);
    expect(fetch404).toHaveBeenCalledTimes(1);

    // CORS / network error -> marked unavailable, no retry, other tracks unaffected
    const urlCors = 'https://cdn.example.com/sub-cors.vtt';
    const corsFetch = vi
      .fn()
      .mockRejectedValue(new TypeError('Failed to fetch (CORS)'));
    await expect(
      probeDirectSubtitleAccess(urlCors, {
        fetchImpl: corsFetch as unknown as typeof fetch,
      }),
    ).resolves.toBe(false);
    expect(isSubtitleUnavailable(urlCors)).toBe(true);
    expect(isSubtitleUnavailable(okUrl)).toBe(false);
    expect(corsFetch).toHaveBeenCalledTimes(1);

    // Subtitle failure does not affect direct video HLS transport plan
    expect(
      buildHlsTransportPlan('https://cdn.example.com/master.m3u8', '', 'direct'),
    ).toEqual(['https://cdn.example.com/master.m3u8']);
  });
});
