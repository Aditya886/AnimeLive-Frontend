export const RATE_LIMITED_STREAM_MESSAGE: string;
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
export function getHlsLoadPolicies(): Record<string, unknown>;
export function getDashBufferPolicy(
  connection?: Record<string, unknown>,
): Record<string, unknown>;
