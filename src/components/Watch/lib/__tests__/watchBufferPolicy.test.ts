import { describe, expect, it } from 'vitest';
import {
  RATE_LIMITED_STREAM_MESSAGE,
  buildHlsTransportPlan,
  extractHlsRetryAfterMs,
  getHlsLoadPolicies,
  isRateLimitedHlsError,
  isTerminalHlsStatus,
  parseRetryAfterMs,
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
});
