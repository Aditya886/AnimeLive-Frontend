export interface StreamSubtitleTrack {
  url: string;
  lang: string;
  label?: string;
  type?: string;
}

export interface StreamConfigSnapshot {
  src: string;
  srcType: 'hls' | 'mp4';
  subTracks: readonly StreamSubtitleTrack[];
  streamHeaders: Record<string, string>;
}

/**
 * Deterministic signature for the active stream configuration. Used to avoid
 * tearing down and recreating ArtPlayer + HLS.js when an effect re-runs with
 * fresh array/object references that describe the exact same stream.
 */
export function buildStreamSignature(config: StreamConfigSnapshot): string {
  const sortedHeaders = Object.keys(config.streamHeaders || {})
    .sort()
    .map((key) => [key, config.streamHeaders[key]]);
  const normalizedSubs = (config.subTracks || []).map((t) => ({
    url: t.url,
    lang: t.lang,
    label: t.label ?? '',
    type: t.type ?? '',
  }));
  return JSON.stringify({
    src: config.src,
    srcType: config.srcType,
    subTracks: normalizedSubs,
    streamHeaders: sortedHeaders,
  });
}

/**
 * Seek an HTMLVideoElement by a relative delta in seconds without touching the
 * media source or player instance.
 */
export function seekVideoTimestamp(
  video: HTMLVideoElement | null | undefined,
  seconds: number,
): number | null {
  if (!video || !Number.isFinite(seconds)) return null;
  const duration =
    Number.isFinite(video.duration) && video.duration > 0
      ? video.duration
      : Infinity;
  const base = Number.isFinite(video.currentTime) ? video.currentTime : 0;
  const nextTime = Math.min(duration, Math.max(0, base + seconds));
  try {
    video.currentTime = nextTime;
    return nextTime;
  } catch {
    return null;
  }
}
