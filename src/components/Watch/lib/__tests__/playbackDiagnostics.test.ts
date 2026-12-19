import { describe, expect, it } from 'vitest';
import {
  formatPlaybackNetworkDetail,
  sanitizeDiagnosticUrl,
} from '../playbackDiagnostics';

describe('playbackDiagnostics', () => {
  it('redacts signed tokens and query parameters from diagnostic URLs', () => {
    expect(
      sanitizeDiagnosticUrl(
        'https://cdn.example.com/hls/master.m3u8?token=secret123&expires=999999',
      ),
    ).toBe('https://cdn.example.com/hls/master.m3u8');

    expect(
      sanitizeDiagnosticUrl(
        'https://user:pass@cdn.example.com/seg-1.ts?sig=abc',
      ),
    ).toBe('https://cdn.example.com/seg-1.ts');

    expect(sanitizeDiagnosticUrl('')).toBe('');
  });

  it('formats HLS network error details without leaking signed query strings', () => {
    const detail = formatPlaybackNetworkDetail({
      type: 'networkError',
      details: 'fragLoadError',
      fatal: true,
      response: { code: 403 },
      context: {
        type: 'fragment',
        url: 'https://cdn.example.com/ep1/seg-001.ts?token=private',
      },
    });

    expect(detail).toEqual({
      type: 'networkError',
      details: 'fragLoadError',
      fatal: true,
      httpStatus: 403,
      resourceType: 'fragment',
      url: 'https://cdn.example.com/ep1/seg-001.ts',
      message: null,
      playbackState: null,
      readyState: null,
      networkState: null,
      bufferedRanges: [],
    });
  });
});
