import { describe, expect, it, vi } from 'vitest';
import {
  RATE_LIMITED_STREAM_MESSAGE,
  SUBTITLE_UNAVAILABLE_MESSAGE,
  PLAYBACK_STATES,
  buildHlsTransportPlan,
  extractHlsRetryAfterMs,
  getHlsLoadPolicies,
  inspectHlsManifestEvent,
  isHlsManifestUrl,
  isRateLimitedHlsError,
  isSubtitleUnavailable,
  isTerminalHlsStatus,
  parseRetryAfterMs,
  probeDirectSubtitleAccess,
  resetSubtitleAvailabilityCache,
  resolveHlsFatalAction,
  resolveSubtitleUrl,
  transitionPlaybackState,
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

    // Worker /api/v1/proxy 410 URL is rejected immediately without network fetch
    const proxySubUrl =
      'https://api.animelive.cc/api/v1/proxy?url=https%3A%2F%2Fcdn.example.com%2Feng-2.vtt';
    const unusedFetch = vi.fn();
    await expect(
      probeDirectSubtitleAccess(proxySubUrl, {
        fetchImpl: unusedFetch as unknown as typeof fetch,
      }),
    ).resolves.toBe(false);
    expect(isSubtitleUnavailable(proxySubUrl)).toBe(true);
    expect(unusedFetch).not.toHaveBeenCalled();

    // HTTP 410 from any endpoint is marked unavailable with no retry
    const url410 = 'https://cdn.example.com/sub-410.vtt';
    const fetch410 = vi
      .fn()
      .mockResolvedValue(new Response('Gone', { status: 410 }));
    await expect(
      probeDirectSubtitleAccess(url410, {
        fetchImpl: fetch410 as unknown as typeof fetch,
      }),
    ).resolves.toBe(false);
    expect(isSubtitleUnavailable(url410)).toBe(true);
    expect(fetch410).toHaveBeenCalledTimes(1);
  });

  it('transitions HLS fatal media and network errors cleanly instead of spinning forever', () => {
    expect(
      resolveHlsFatalAction({ type: 'mediaError', mediaRetries: 0 }),
    ).toBe('recoverMedia');
    expect(
      resolveHlsFatalAction({ type: 'mediaError', mediaRetries: 1 }),
    ).toBe('fail');
    expect(
      resolveHlsFatalAction({
        type: 'networkError',
        playbackStarted: false,
        transportIndex: 0,
        transportLength: 2,
      }),
    ).toBe('nextTransport');
    expect(
      resolveHlsFatalAction({
        type: 'networkError',
        playbackStarted: false,
        transportIndex: 1,
        transportLength: 2,
      }),
    ).toBe('fail');
  });

  it('tracks the complete HLS playback state machine without infinite loading', () => {
    let state = transitionPlaybackState(PLAYBACK_STATES.IDLE, 'LOAD_START');
    expect(state).toBe('loading');

    state = transitionPlaybackState(state, 'MANIFEST_PARSED');
    expect(state).toBe('manifest_loaded');

    state = transitionPlaybackState(state, 'WAITING');
    expect(state).toBe('buffering');

    state = transitionPlaybackState(state, 'PLAYING');
    expect(state).toBe('playing');

    state = transitionPlaybackState(state, 'RECOVERING');
    expect(state).toBe('recovering');

    state = transitionPlaybackState(state, 'NO_PLAYABLE_DATA');
    expect(state).toBe('failed');

    // Failed state stays failed until an explicit RESET or LOAD_START
    expect(transitionPlaybackState(state, 'MANIFEST_PARSED')).toBe('failed');
    expect(transitionPlaybackState(state, 'RESET')).toBe('idle');
  });

  it('flags empty, HTML, and invalid manifest responses while accepting valid M3U8 playlists', () => {
    expect(isHlsManifestUrl('https://edge.vidcache.workers.dev/hls/abc/master.m3u8?token=1')).toBe(true);
    expect(isHlsManifestUrl('https://cdn.example.com/video.mp4')).toBe(false);

    const emptyRes = inspectHlsManifestEvent({
      url: 'https://edge.vidcache.workers.dev/hls/abc/master.m3u8',
      response: { code: 200, data: '' },
      networkDetails: {
        status: 200,
        responseURL: 'https://edge.vidcache.workers.dev/hls/abc/master.m3u8',
        getResponseHeader: (h: string) =>
          h.toLowerCase() === 'content-type'
            ? 'application/vnd.apple.mpegurl'
            : h.toLowerCase() === 'content-length'
              ? '0'
              : null,
      },
    });
    expect(emptyRes.valid).toBe(false);
    expect(emptyRes.kind).toBe('empty');
    expect(emptyRes.byteLength).toBe(0);
    expect(emptyRes.contentLength).toBe('0');

    const htmlRes = inspectHlsManifestEvent({
      url: 'https://edge.vidcache.workers.dev/hls/abc/master.m3u8',
      response: { code: 200, data: '<!doctype html><html><body>Blocked</body></html>' },
    });
    expect(htmlRes.valid).toBe(false);
    expect(htmlRes.kind).toBe('html');

    const invalidRes = inspectHlsManifestEvent({
      url: 'https://edge.vidcache.workers.dev/hls/abc/master.m3u8',
      response: { code: 200, data: '#EXTM3U\n' },
    });
    expect(invalidRes.valid).toBe(false);
    expect(invalidRes.kind).toBe('invalid');

    const validMaster = inspectHlsManifestEvent({
      url: 'https://edge.vidcdn-904.workers.dev/hls/abc/master.m3u8',
      response: {
        code: 200,
        data: '#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=1779290,RESOLUTION=1920x1080\nindex-f1-v1-a1.m3u8\n',
      },
      networkDetails: {
        status: 200,
        responseURL: 'https://edge.vidcdn-904.workers.dev/hls/abc/master.m3u8',
        getResponseHeader: () => 'application/vnd.apple.mpegurl; charset=utf-8',
      },
    });
    expect(validMaster.valid).toBe(true);
    expect(validMaster.kind).toBe('valid_m3u8');
    expect(validMaster.byteLength).toBeGreaterThan(0);
    expect(validMaster.redirected).toBe(false);
  });
});
