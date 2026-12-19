const BOOT_EPOCH_MS = Date.now();

/**
 * Redacts signed query parameters, tokens, and credentials from URLs before
 * logging diagnostic playback events.
 */
export function sanitizeDiagnosticUrl(rawUrl: string | null | undefined): string {
  const value = String(rawUrl || '').trim();
  if (!value) return '';
  try {
    const parsed = new URL(value, 'https://animelive.cc');
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return value.split('?')[0].split('#')[0];
  }
}

export function getBufferedRangesSnapshot(
  video: Pick<HTMLVideoElement, 'buffered'> | null | undefined,
): string[] {
  if (!video?.buffered) return [];
  const ranges: string[] = [];
  for (let i = 0; i < video.buffered.length; i += 1) {
    ranges.push(
      `${video.buffered.start(i).toFixed(2)}-${video.buffered.end(i).toFixed(2)}`,
    );
  }
  return ranges;
}

export function formatPlaybackNetworkDetail(
  data: {
    type?: string;
    details?: string;
    fatal?: boolean;
    url?: string;
    response?: { code?: number; status?: number };
    context?: { url?: string; type?: string };
    frag?: { url?: string; type?: string; sn?: number | string };
    err?: { message?: string };
  },
  extra: {
    playbackState?: string;
    video?: Pick<HTMLVideoElement, 'readyState' | 'networkState' | 'buffered'> | null;
  } = {},
): Record<string, unknown> {
  const status = data?.response?.code ?? data?.response?.status ?? null;
  const rawUrl = data?.url || data?.context?.url || data?.frag?.url || '';
  return {
    type: data?.type || 'unknown',
    details: data?.details || 'unknown',
    fatal: Boolean(data?.fatal),
    httpStatus: typeof status === 'number' && status > 0 ? status : null,
    resourceType: data?.context?.type || data?.frag?.type || null,
    url: sanitizeDiagnosticUrl(rawUrl),
    message: data?.err?.message || null,
    playbackState: extra.playbackState ?? null,
    readyState: extra.video?.readyState ?? null,
    networkState: extra.video?.networkState ?? null,
    bufferedRanges: getBufferedRangesSnapshot(extra.video),
  };
}

export function logPlaybackDiag(
  event: string,
  detail?: Record<string, unknown>,
): void {
  const elapsedMs = Date.now() - BOOT_EPOCH_MS;
  const stamp = new Date().toISOString();
  if (detail) {
    console.info(`[AnimeLive Playback ${stamp} +${elapsedMs}ms] ${event}`, detail);
  } else {
    console.info(`[AnimeLive Playback ${stamp} +${elapsedMs}ms] ${event}`);
  }
}
