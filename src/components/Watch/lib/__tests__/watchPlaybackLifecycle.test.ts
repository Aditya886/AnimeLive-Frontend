import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildStreamSignature,
  seekVideoTimestamp,
} from '../watchStreamLifecycle';
import {
  attemptSkipSegment,
  getSkipTarget,
  isSkipPromptWindow,
  shouldShowManualSkipOverlay,
} from '../skipOverlayPolicy';
import {
  getHlsBufferPolicy,
  getHlsLoadPolicies,
  isTerminalHlsStatus,
} from '../watchBufferPolicy';
import {
  configureSegmentPool,
  peekSegment,
  prefetchSegments,
  resetSegmentPool,
} from '../../../../lib/hlsPrefetch';

describe('watchStreamLifecycle', () => {
  it('produces identical signatures for equivalent configs with fresh object/array references', () => {
    const sigA = buildStreamSignature({
      src: 'https://api.animelive.cc/api/v1/proxy?url=stream.m3u8',
      srcType: 'hls',
      subTracks: [
        { url: 'https://cdn.example/en.vtt', lang: 'en', label: 'English', type: 'vtt' },
      ],
      streamHeaders: { Referer: 'https://ref.example', Origin: 'https://orig.example' },
    });
    const sigB = buildStreamSignature({
      src: 'https://api.animelive.cc/api/v1/proxy?url=stream.m3u8',
      srcType: 'hls',
      subTracks: [
        { url: 'https://cdn.example/en.vtt', lang: 'en', label: 'English', type: 'vtt' },
      ],
      streamHeaders: { Origin: 'https://orig.example', Referer: 'https://ref.example' },
    });
    expect(sigA).toBe(sigB);
  });

  it('produces distinct signatures when stream URL, tracks, or headers change', () => {
    const base = {
      src: 'https://api.animelive.cc/stream-a.m3u8',
      srcType: 'hls' as const,
      subTracks: [],
      streamHeaders: {},
    };
    expect(buildStreamSignature(base)).not.toBe(
      buildStreamSignature({ ...base, src: 'https://api.animelive.cc/stream-b.m3u8' }),
    );
    expect(buildStreamSignature(base)).not.toBe(
      buildStreamSignature({
        ...base,
        subTracks: [{ url: 'https://cdn.example/en.vtt', lang: 'en' }],
      }),
    );
    expect(buildStreamSignature(base)).not.toBe(
      buildStreamSignature({ ...base, streamHeaders: { Referer: 'https://ref.example' } }),
    );
  });

  it('seeks forward and backward within [0, duration] without touching src', () => {
    const video = {
      currentTime: 45,
      duration: 100,
      src: 'blob:existing-player-instance',
    } as unknown as HTMLVideoElement;

    expect(seekVideoTimestamp(video, 15)).toBe(60);
    expect(video.currentTime).toBe(60);
    expect(video.src).toBe('blob:existing-player-instance');

    expect(seekVideoTimestamp(video, -90)).toBe(0);
    expect(video.currentTime).toBe(0);

    expect(seekVideoTimestamp(video, 150)).toBe(100);
    expect(video.currentTime).toBe(100);

    expect(seekVideoTimestamp(null, 15)).toBeNull();
    expect(seekVideoTimestamp(video, Number.NaN)).toBeNull();
  });
});

describe('skipOverlayPolicy', () => {
  it('computes duration-capped skip target', () => {
    expect(getSkipTarget({ start: 10, end: 100 }, 1400)).toBe(100);
    expect(getSkipTarget({ start: 1300, end: 1410 }, 1400)).toBe(1399.5);
    expect(getSkipTarget({ start: 10, end: 0 }, 1400)).toBeNull();
  });

  it('attempts segment skip without reloading and handles async seeking state', () => {
    const syncVideo = {
      currentTime: 15,
      duration: 1400,
      readyState: 4,
      seeking: false,
    } as unknown as HTMLVideoElement;
    expect(attemptSkipSegment(syncVideo, { start: 10, end: 100 })).toBe(true);
    expect(syncVideo.currentTime).toBe(100);

    // Simulate MSE async seek where currentTime lags until seeked fires
    const backingTime = 15;
    const asyncSeekVideo = {
      get currentTime() {
        return backingTime;
      },
      set currentTime(_v: number) {
        (this as { seeking: boolean }).seeking = true;
      },
      duration: 1400,
      readyState: 2,
      seeking: false,
    } as unknown as HTMLVideoElement;
    expect(attemptSkipSegment(asyncSeekVideo, { start: 10, end: 100 })).toBe(true);

    // ReadyState 0 (not seekable yet) should report failure
    const unreadyVideo = {
      get currentTime() {
        return 0;
      },
      set currentTime(_v: number) {
        // ignored by unready media element
      },
      duration: 1400,
      readyState: 0,
      seeking: false,
    } as unknown as HTMLVideoElement;
    expect(attemptSkipSegment(unreadyVideo, { start: 10, end: 100 })).toBe(false);
  });

  it('controls manual skip overlay visibility across auto-skip and seek-back', () => {
    const segment = { start: 10, end: 100 };
    expect(isSkipPromptWindow(segment, 9)).toBe(true);
    expect(isSkipPromptWindow(segment, 5)).toBe(false);

    expect(
      shouldShowManualSkipOverlay({
        segment,
        currentTime: 20,
        autoSkip: true,
        autoSkipFailed: false,
        autoSkipHandled: false,
      }),
    ).toBe(false);

    expect(
      shouldShowManualSkipOverlay({
        segment,
        currentTime: 20,
        autoSkip: true,
        autoSkipFailed: false,
        autoSkipHandled: true,
      }),
    ).toBe(true);
  });
});

describe('watchBufferPolicy', () => {
  it('keeps non-Kiwi buffer policy adaptive and reserves larger buffers for Kiwi', () => {
    const standard = getHlsBufferPolicy({}, { kiwi: false });
    expect(standard.maxBufferLength).toBeUndefined();
    expect(standard.maxBufferSize).toBe(128 * 1024 * 1024);

    const kiwi = getHlsBufferPolicy({}, { kiwi: true });
    expect(kiwi.maxBufferLength).toBe(120);
    expect(kiwi.maxMaxBufferLength).toBe(300);
    expect(kiwi.maxBufferSize).toBe(512 * 1024 * 1024);
  });

  it('does not retry terminal HLS HTTP statuses', () => {
    expect(isTerminalHlsStatus(403)).toBe(true);
    expect(isTerminalHlsStatus(404)).toBe(true);
    expect(isTerminalHlsStatus(502)).toBe(false);

    const policies = getHlsLoadPolicies() as {
      fragLoadPolicy: {
        default: {
          errorRetry: {
            shouldRetry: (
              config: unknown,
              retryCount: number,
              isTimeout: boolean,
              response: { code?: number },
            ) => boolean;
          };
        };
      };
    };
    expect(
      policies.fragLoadPolicy.default.errorRetry.shouldRetry({}, 0, false, { code: 403 }),
    ).toBe(false);
    expect(
      policies.fragLoadPolicy.default.errorRetry.shouldRetry({}, 0, false, { code: 503 }),
    ).toBe(true);
  });
});

describe('hlsPrefetch', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    resetSegmentPool();
    fetchMock.mockReset();
    fetchMock.mockResolvedValue({
      ok: true,
      arrayBuffer: async () => new ArrayBuffer(16),
    });
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    resetSegmentPool();
    vi.unstubAllGlobals();
  });

  it('omits custom CDN headers on /api/v1/proxy URLs to avoid CORS preflights', async () => {
    configureSegmentPool({ Referer: 'https://cdn.example/' });
    prefetchSegments([
      { url: 'https://api.animelive.cc/api/v1/proxy?url=seg1.ts' },
      { url: 'https://cdn.example/direct/seg2.ts' },
    ]);

    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));

    const [, proxyInit] = fetchMock.mock.calls[0];
    const [, directInit] = fetchMock.mock.calls[1];
    expect(proxyInit.headers).toEqual({});
    expect(directInit.headers).toEqual({ Referer: 'https://cdn.example/' });
  });

  it('preserves 206 Partial Content byte-range responses without truncating them', async () => {
    const chunk = new Uint8Array([1, 2, 3, 4, 5, 6]).buffer;
    fetchMock.mockResolvedValueOnce({
      ok: true,
      status: 206,
      arrayBuffer: async () => chunk,
    });

    prefetchSegments([
      { url: 'https://cdn.example/video.ts', byteRange: [1000, 1006] },
    ]);

    const pooled = peekSegment('https://cdn.example/video.ts', 1000, 1006);
    expect(pooled).toBeDefined();
    const resolved = await pooled!;
    expect(resolved.byteLength).toBe(6);
  });

  it('aborts in-flight prefetch requests when resetSegmentPool runs on seek', async () => {
    let capturedSignal: AbortSignal | null | undefined;
    fetchMock.mockImplementationOnce((_url: string, init?: RequestInit) => {
      capturedSignal = init?.signal;
      return new Promise(() => {});
    });

    prefetchSegments([{ url: 'https://cdn.example/old-seg.ts' }]);
    await vi.waitFor(() => expect(capturedSignal).toBeDefined());
    expect(capturedSignal?.aborted).toBe(false);

    resetSegmentPool();
    expect(capturedSignal?.aborted).toBe(true);
  });
});
