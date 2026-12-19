const MEBIBYTE = 1024 * 1024
const TERMINAL_HLS_HTTP_STATUSES = new Set([401, 403, 404, 410, 429])
export const RATE_LIMITED_STREAM_MESSAGE =
  'This streaming provider is temporarily rate-limited. Please try again later.'
export const SUBTITLE_UNAVAILABLE_MESSAGE =
  'This subtitle is currently unavailable.'

const unavailableSubtitleUrls = new Set()

export function isSubtitleUnavailable(url) {
  const trimmed = String(url || '').trim()
  return Boolean(trimmed && unavailableSubtitleUrls.has(trimmed))
}

export function markSubtitleUnavailable(url) {
  const trimmed = String(url || '').trim()
  if (trimmed) unavailableSubtitleUrls.add(trimmed)
}

export function resetSubtitleAvailabilityCache() {
  unavailableSubtitleUrls.clear()
}

// hls.js and dash.js default forward/backward buffer targets. We deliberately
// do NOT pin maxBufferLength / maxMaxBufferLength / backBufferLength here —
// the player manages its own MediaSource reserve based on the live segment
// cadence, the connection profile, and the device's MSE budget. Pinning a
// fixed ceiling either throttles smooth playback on fast links or lets a
// slow stream blow past the intended reserve.
const HLS_DEFAULT_FORWARD_BUFFER_SECONDS = 30
const HLS_DEFAULT_BACK_BUFFER_SECONDS = 90

/**
 * Returns the hls.js buffering settings we still want to control explicitly.
 * Forward / max / back buffer length are intentionally left to hls.js
 * defaults so the player can grow its MediaSource reserve freely; this
 * function only pins the byte-level cap that protects device RAM.
 */
export function getHlsBufferPolicy(_connection = {}, { kiwi = false } = {}) {
  if (kiwi) {
    return {
      // Kiwi's proxy can expose the whole VOD through video.buffered while
      // only a few HLS fragments have arrived. Give hls.js a large forward
      // reserve to survive transient CDN/proxy delays without stalling.
      // The player manages its own MediaSource budget, so these ceilings
      // protect device RAM without choking the adaptive reserve.
      maxBufferLength: 120,
      maxMaxBufferLength: 300,
      backBufferLength: 90,
      frontBufferFlushThreshold: 30,
      maxBufferSize: 512 * MEBIBYTE,
    }
  }

  return {
    // Byte cap only. No time-based cap here for non-Kiwi providers: hls.js
    // manages their reserve using its normal adaptive behavior.
    maxBufferSize: 128 * MEBIBYTE,
  }
}

/**
 * HLS fragments are immutable media chunks for a specific tokenized URL. Ask
 * the browser to reuse a matching HTTP-cache entry when the origin permits it.
 * Manifests retain the normal cache policy so token refresh and ABR updates are
 * not served from a stale playlist.
 */
export function getHlsRequestCacheMode(_context = {}) {
  // MSE provides its own playback reserve. Forcing all VOD fragments into the
  // browser HTTP cache made the full episode look buffered and could retain
  // far more media than the player target. Normal caching honors the origin's
  // headers and allows browser eviction.
  return 'default'
}

/**
 * Signed-URL and throttling responses cannot be repaired by repeating the
 * exact same request. Gateway failures are deliberately not terminal: they
 * are commonly transient while a proxy or upstream is recovering.
 */
export function isTerminalHlsStatus(status) {
  return TERMINAL_HLS_HTTP_STATUSES.has(Number(status))
}

export function isRateLimitedHlsError(data) {
  const status = Number(data?.response?.code ?? data?.response?.status ?? 0)
  return status === 429
}

export function parseRetryAfterMs(headerValue, nowMs = Date.now()) {
  if (headerValue == null) return null
  const raw = String(headerValue).trim()
  if (!raw) return null
  if (/^\d+$/.test(raw)) {
    return Math.max(0, Number(raw) * 1000)
  }
  const targetMs = Date.parse(raw)
  if (!Number.isFinite(targetMs)) return null
  return Math.max(0, targetMs - nowMs)
}

export function extractHlsRetryAfterMs(data, nowMs = Date.now()) {
  const fromXhr = data?.networkDetails?.getResponseHeader?.('Retry-After')
  const fromFetch = data?.response?.headers?.get?.('Retry-After')
  const fromObj =
    data?.response?.headers?.['retry-after'] ??
    data?.response?.headers?.['Retry-After']
  return parseRetryAfterMs(fromXhr ?? fromFetch ?? fromObj ?? null, nowMs)
}

export function buildHlsTransportPlan(url, proxiedUrl, verification) {
  if (verification === 'direct') {
    return url ? [url] : []
  }
  return Array.from(new Set([proxiedUrl, url]).values()).filter(Boolean)
}

export function resolveSubtitleUrl(
  url,
  { verification, headers, proxiedUrl } = {},
) {
  const trimmed = String(url || '').trim()
  if (!trimmed) {
    return { url: null, direct: false, reason: 'empty' }
  }
  if (verification === 'direct') {
    const hasCustomHeaders =
      Boolean(headers) && Object.keys(headers).length > 0
    if (hasCustomHeaders) {
      return { url: null, direct: false, reason: 'requires-headers' }
    }
    return { url: trimmed, direct: true, reason: null }
  }
  return {
    url: proxiedUrl || null,
    direct: false,
    reason: proxiedUrl ? null : 'unavailable',
  }
}

export function probeDirectSubtitleAccess(
  url,
  { signal, fetchImpl = globalThis.fetch } = {},
) {
  const trimmed = String(url || '').trim()
  if (!trimmed || typeof fetchImpl !== 'function') return Promise.resolve(false)
  if (trimmed.includes('/api/v1/proxy')) {
    markSubtitleUnavailable(trimmed)
    return Promise.resolve(false)
  }
  if (unavailableSubtitleUrls.has(trimmed)) return Promise.resolve(false)
  return (async () => {
    try {
      const response = await fetchImpl(trimmed, {
        mode: 'cors',
        credentials: 'omit',
        signal,
      })
      if (response?.ok) return true
      markSubtitleUnavailable(trimmed)
      return false
    } catch {
      markSubtitleUnavailable(trimmed)
      return false
    }
  })()
}

export const PLAYBACK_STATES = Object.freeze({
  IDLE: 'idle',
  LOADING: 'loading',
  MANIFEST_LOADED: 'manifest_loaded',
  BUFFERING: 'buffering',
  PLAYING: 'playing',
  RECOVERING: 'recovering',
  FAILED: 'failed',
})

export function transitionPlaybackState(current, event) {
  switch (event) {
    case 'RESET':
      return PLAYBACK_STATES.IDLE
    case 'LOAD_START':
      return PLAYBACK_STATES.LOADING
    case 'MANIFEST_PARSED':
      return current === PLAYBACK_STATES.FAILED
        ? PLAYBACK_STATES.FAILED
        : PLAYBACK_STATES.MANIFEST_LOADED
    case 'WAITING':
      return current === PLAYBACK_STATES.FAILED
        ? PLAYBACK_STATES.FAILED
        : PLAYBACK_STATES.BUFFERING
    case 'PLAYING':
    case 'CANPLAY':
      return PLAYBACK_STATES.PLAYING
    case 'RECOVERING':
      return current === PLAYBACK_STATES.FAILED
        ? PLAYBACK_STATES.FAILED
        : PLAYBACK_STATES.RECOVERING
    case 'FATAL_ERROR':
    case 'NO_PLAYABLE_DATA':
      return PLAYBACK_STATES.FAILED
    default:
      return current || PLAYBACK_STATES.IDLE
  }
}

export function resolveHlsFatalAction({
  type,
  mediaRetries = 0,
  playbackStarted = false,
  transportIndex = 0,
  transportLength = 1,
} = {}) {
  if (type === 'mediaError' && mediaRetries < 1) {
    return 'recoverMedia'
  }
  if (
    type === 'networkError' &&
    !playbackStarted &&
    transportIndex + 1 < transportLength
  ) {
    return 'nextTransport'
  }
  return 'fail'
}

/**
 * hls.js owns transient segment, playlist, and manifest retry. Letting the
 * outer player reload the source at the first recoverable failure discards
 * the MediaSource buffer and creates visible ArtPlayer reconnect loops.
 */
export function getHlsLoadPolicies() {
  const retryTransientResponse = (_config, _retryCount, _isTimeout, response) =>
    !isTerminalHlsStatus(response?.code ?? response?.status)

  const retry = (maxNumRetry, retryDelayMs, maxRetryDelayMs) => ({
    maxNumRetry,
    retryDelayMs,
    maxRetryDelayMs,
    backoff: 'exponential',
    shouldRetry: retryTransientResponse,
  })

  return {
    manifestLoadPolicy: {
      default: {
        maxTimeToFirstByteMs: 15_000,
        maxLoadTimeMs: 30_000,
        timeoutRetry: retry(1, 750, 2_000),
        errorRetry: retry(1, 1_000, 3_000),
      },
    },
    playlistLoadPolicy: {
      default: {
        maxTimeToFirstByteMs: 15_000,
        maxLoadTimeMs: 30_000,
        timeoutRetry: retry(2, 750, 3_000),
        errorRetry: retry(2, 1_000, 4_000),
      },
    },
    fragLoadPolicy: {
      default: {
        maxTimeToFirstByteMs: 15_000,
        maxLoadTimeMs: 90_000,
        timeoutRetry: retry(2, 750, 3_000),
        errorRetry: retry(3, 1_000, 6_000),
      },
    },
  }
}

/**
 * Express the same no-fixed-cap policy through dash.js's forward and backward
 * buffer settings. dash.js does not have a "default reserve" the way hls.js
 * does, so we hand it the same forward/back values the hls.js default would
 * have used and otherwise let it manage the MediaSource freely.
 */
export function getDashBufferPolicy(_connection = {}) {
  return {
    initialBufferLevel: Math.min(6, HLS_DEFAULT_FORWARD_BUFFER_SECONDS),
    bufferTimeDefault: HLS_DEFAULT_FORWARD_BUFFER_SECONDS,
    bufferTimeAtTopQuality: HLS_DEFAULT_FORWARD_BUFFER_SECONDS,
    bufferTimeAtTopQualityLongForm: HLS_DEFAULT_FORWARD_BUFFER_SECONDS,
    longFormContentDurationThreshold: 600,
    bufferToKeep: HLS_DEFAULT_BACK_BUFFER_SECONDS,
    bufferPruningInterval: 15,
    fastSwitchEnabled: true,
  }
}

/**
 * Return true when a URL's path clearly identifies an HLS playlist (.m3u8).
 */
export function isHlsManifestUrl(rawUrl) {
  const value = String(rawUrl || '').trim()
  if (!value) return false
  try {
    const parsed = new URL(value, 'https://animelive.cc')
    return /\.m3u8$/i.test(parsed.pathname)
  } catch {
    return /\.m3u8(?:[?#]|$)/i.test(value)
  }
}

function readHeader(networkDetails, name) {
  if (!networkDetails) return null
  if (typeof networkDetails.getResponseHeader === 'function') {
    return networkDetails.getResponseHeader(name) || null
  }
  const headers = networkDetails.headers
  if (headers && typeof headers.get === 'function') {
    return headers.get(name) || null
  }
  return null
}

/**
 * Inspect an hls.js MANIFEST_LOADED (or manifest error) payload and verify that
 * the response body is non-empty valid M3U8 text rather than 0 bytes or HTML.
 */
export function inspectHlsManifestEvent(eventData) {
  const networkDetails = eventData?.networkDetails
  const rawData =
    typeof eventData?.response?.data === 'string'
      ? eventData.response.data
      : typeof networkDetails?.responseText === 'string'
        ? networkDetails.responseText
        : typeof networkDetails?.response === 'string'
          ? networkDetails.response
          : null

  const byteLength = rawData ? rawData.length : 0
  const contentType = readHeader(networkDetails, 'content-type')
  const contentLength = readHeader(networkDetails, 'content-length')
  const finalUrl =
    networkDetails?.responseURL ||
    networkDetails?.url ||
    eventData?.response?.url ||
    eventData?.url ||
    null
  const requestUrl = eventData?.url || null
  const redirected = Boolean(
    networkDetails?.redirected ||
      (finalUrl && requestUrl && finalUrl !== requestUrl),
  )
  const httpStatus =
    networkDetails?.status ??
    eventData?.response?.code ??
    eventData?.response?.status ??
    null

  let kind = 'invalid'
  const trimmed = rawData ? rawData.trim() : ''
  if (!trimmed) {
    kind = 'empty'
  } else if (trimmed.startsWith('<')) {
    kind = 'html'
  } else if (trimmed.startsWith('#EXTM3U')) {
    const hasPlaylistEntry = trimmed
      .split(/\r?\n/)
      .some((line) => {
        const l = line.trim()
        return (
          (l && !l.startsWith('#')) ||
          l.startsWith('#EXT-X-STREAM-INF') ||
          l.startsWith('#EXTINF')
        )
      })
    kind = hasPlaylistEntry ? 'valid_m3u8' : 'invalid'
  }

  return {
    valid: kind === 'valid_m3u8',
    kind,
    byteLength,
    httpStatus: typeof httpStatus === 'number' && httpStatus > 0 ? httpStatus : null,
    contentType,
    contentLength,
    redirected,
    finalUrl,
  }
}
