export const RATE_LIMITED_STREAM_MESSAGE: string;
export const SUBTITLE_UNAVAILABLE_MESSAGE: string;
export function getHlsBufferPolicy(
  connection?: Record<string, unknown>,
  options?: { kiwi?: boolean },
): Record<string, unknown>;
export function getHlsRequestCacheMode(context?: { url?: string }): string;
export function isTerminalHlsStatus(status: unknown): boolean;
export function isRateLimitedHlsError(data: unknown): boolean;
export function parseRetryAfterMs(
  headerValue: unknown,
  nowMs?: number,
): number | null;
export function extractHlsRetryAfterMs(
  data: unknown,
  nowMs?: number,
): number | null;
export function buildHlsTransportPlan(
  url: string,
  proxiedUrl: string,
  verification?: string,
): string[];
export function resolveSubtitleUrl(
  url: string,
  options?: {
    verification?: string;
    headers?: Record<string, string> | null;
    proxiedUrl?: string;
  },
): { url: string | null; direct: boolean; reason: string | null };
export function isSubtitleUnavailable(url: string): boolean;
export function markSubtitleUnavailable(url: string): void;
export function resetSubtitleAvailabilityCache(): void;
export function probeDirectSubtitleAccess(
  url: string,
  options?: {
    signal?: AbortSignal;
    fetchImpl?: typeof fetch;
  },
): Promise<boolean>;
export type PlaybackState =
  | 'idle'
  | 'loading'
  | 'manifest_loaded'
  | 'buffering'
  | 'playing'
  | 'recovering'
  | 'failed';
export type PlaybackStateEvent =
  | 'RESET'
  | 'LOAD_START'
  | 'MANIFEST_PARSED'
  | 'WAITING'
  | 'PLAYING'
  | 'CANPLAY'
  | 'RECOVERING'
  | 'FATAL_ERROR'
  | 'NO_PLAYABLE_DATA';
export const PLAYBACK_STATES: Record<string, PlaybackState>;
export function transitionPlaybackState(
  current: PlaybackState,
  event: PlaybackStateEvent,
): PlaybackState;
export function resolveHlsFatalAction(options?: {
  type?: string;
  mediaRetries?: number;
  playbackStarted?: boolean;
  transportIndex?: number;
  transportLength?: number;
}): 'recoverMedia' | 'nextTransport' | 'fail';
export function getHlsLoadPolicies(): Record<string, unknown>;
export function getDashBufferPolicy(
  connection?: Record<string, unknown>,
): Record<string, unknown>;
export function isHlsManifestUrl(rawUrl: string | null | undefined): boolean;
export interface HlsManifestInspection {
  valid: boolean;
  kind: 'empty' | 'html' | 'invalid' | 'valid_m3u8';
  byteLength: number;
  httpStatus: number | null;
  contentType: string | null;
  contentLength: string | null;
  redirected: boolean;
  finalUrl: string | null;
}
export function inspectHlsManifestEvent(
  eventData: Record<string, unknown> | null | undefined,
): HlsManifestInspection;
