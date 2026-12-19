export const STREAMING_UNAVAILABLE_MESSAGE =
  'Streaming is temporarily unavailable for this episode.';

export type ProviderAuthorizationStatus = 'supported' | 'unsupported';

export type ProviderLifecycleStatus =
  | 'authorized'
  | 'unconfigured'
  | 'unsupported'
  | 'unavailable'
  | 'temporarily_failed';

export type UnifiedPlaybackFormat = 'hls' | 'mp4' | 'embed' | 'dash';

export interface EpisodeDescriptor {
  animeId: number;
  episodeNumber: number;
  title?: string;
}

export interface AudioTrackDescriptor {
  lang: string;
  label: string;
  url?: string;
}

export interface LicensedSourceRecord {
  anime_id: number;
  episode_number: number;
  provider_id: string;
  playback_type: UnifiedPlaybackFormat;
  playback_reference: string;
  territory_restrictions?: {
    allowedCountries?: string[];
    blockedCountries?: string[];
  } | null;
  audio_language?: string;
  subtitle_language?: string;
  rights_holder?: string;
  license_start_date?: string | null;
  license_expiry_date?: string | null;
  enabled: boolean;
}

export interface UnifiedProviderContract {
  readonly providerId: string;
  readonly providerName: string;
  readonly authorizationStatus: ProviderLifecycleStatus;
  readonly supportedCountries: string[];
  readonly supportedFormats: UnifiedPlaybackFormat[];
  readonly priority: number;
  readonly enabled: boolean;
  getEpisodes(animeId: number): Promise<EpisodeDescriptor[]>;
  getSources(
    animeId: number,
    episodeNumber: number,
    options?: { countryCode?: string },
  ): Promise<RawStreamSource[]>;
  validateSource(source: RawStreamSource): Promise<{ valid: boolean; reason: string }>;
  getSubtitles(animeId: number, episodeNumber: number): Promise<RawSubtitleTrack[]>;
  getAudioTracks(animeId: number, episodeNumber: number): Promise<AudioTrackDescriptor[]>;
}

/**
 * Enforces territory restrictions, enabled flag, and license start/expiry
 * windows before a licensed episode source can be exposed for playback.
 */
export function isSourceLicensedForPlayback(
  record: Pick<
    LicensedSourceRecord,
    'enabled' | 'territory_restrictions' | 'license_start_date' | 'license_expiry_date'
  >,
  options?: { countryCode?: string; now?: number },
): { allowed: boolean; reason: string } {
  if (!record.enabled) {
    return { allowed: false, reason: 'source_disabled' };
  }
  const now = options?.now ?? Date.now();
  if (record.license_start_date) {
    const startMs = Date.parse(record.license_start_date);
    if (Number.isFinite(startMs) && now < startMs) {
      return { allowed: false, reason: 'license_not_started' };
    }
  }
  if (record.license_expiry_date) {
    const expiryMs = Date.parse(record.license_expiry_date);
    if (Number.isFinite(expiryMs) && now > expiryMs) {
      return { allowed: false, reason: 'license_expired' };
    }
  }
  const country = String(options?.countryCode || '').trim().toUpperCase();
  const restrictions = record.territory_restrictions;
  if (restrictions && country) {
    const blocked = (restrictions.blockedCountries ?? []).map((c) => c.toUpperCase());
    if (blocked.includes(country)) {
      return { allowed: false, reason: 'territory_blocked' };
    }
    const allowed = (restrictions.allowedCountries ?? []).map((c) => c.toUpperCase());
    if (allowed.length > 0 && !allowed.includes(country)) {
      return { allowed: false, reason: 'territory_not_allowed' };
    }
  }
  return { allowed: true, reason: 'licensed' };
}

export interface RawSubtitleTrack {
  url?: string;
  lang?: string;
  label?: string;
}

export interface RawStreamSource {
  url?: string;
  type?: string;
  quality?: string;
  verification?: string;
  provider?: string;
  subtitles?: RawSubtitleTrack[];
}

export interface RawStreamServer {
  name?: string;
  provider?: string;
  lang?: string;
  headers?: Record<string, string>;
  sources?: RawStreamSource[];
}

export interface StreamProviderAdapter {
  readonly id: string;
  readonly displayName: string;
  readonly authorizationStatus: ProviderAuthorizationStatus;
  /**
   * Returns true only when this provider supports authorized browser playback
   * from the given page origin (e.g. valid CORS + real media playlist).
   */
  supportsOrigin(origin: string): boolean;
  /**
   * Optional provider-specific source normalization. Returning null excludes
   * the source from playback candidates.
   */
  normalizeSource?: (
    source: RawStreamSource,
    server?: RawStreamServer,
  ) => RawStreamSource | null;
}

export function isLocalDevOrigin(origin: string): boolean {
  const value = String(origin || '').trim().toLowerCase();
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '[::1]'
    );
  } catch {
    return false;
  }
}

function getRuntimeOrigin(explicitOrigin?: string): string {
  if (typeof explicitOrigin === 'string') return explicitOrigin;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

/**
 * Zenbu (megadown.zen-bu.cc / edge.vidcdn-904.workers.dev /
 * edge.vidcache.workers.dev) rejects https://animelive.cc with
 * Access-Control-Allow-Origin: https://zen-bu.cc and a 4s decoy playlist,
 * while permitting http://localhost:3000 during local development.
 */
export const zenbuProviderAdapter: StreamProviderAdapter = {
  id: 'zenbu',
  displayName: 'Zenbu',
  authorizationStatus: 'unsupported',
  supportsOrigin(origin: string): boolean {
    return isLocalDevOrigin(origin);
  },
};

const adapterRegistry = new Map<string, StreamProviderAdapter>([
  [zenbuProviderAdapter.id, zenbuProviderAdapter],
]);

export function registerStreamProviderAdapter(
  adapter: StreamProviderAdapter,
): void {
  const key = adapter.id.trim().toLowerCase();
  if (!key) return;
  adapterRegistry.set(key, adapter);
}

export function unregisterStreamProviderAdapter(providerId: string): void {
  adapterRegistry.delete(String(providerId || '').trim().toLowerCase());
}

export function getStreamProviderAdapter(
  providerId: string | null | undefined,
): StreamProviderAdapter | null {
  const key = String(providerId || '').trim().toLowerCase();
  if (!key) return null;
  return adapterRegistry.get(key) ?? null;
}

export function listStreamProviderAdapters(): {
  supported: StreamProviderAdapter[];
  unsupported: StreamProviderAdapter[];
} {
  const supported: StreamProviderAdapter[] = [];
  const unsupported: StreamProviderAdapter[] = [];
  for (const adapter of adapterRegistry.values()) {
    if (adapter.authorizationStatus === 'supported') {
      supported.push(adapter);
    } else {
      unsupported.push(adapter);
    }
  }
  return { supported, unsupported };
}

/**
 * Only expose a source as playable when its provider is registered and
 * explicitly supports browser playback on the current origin.
 */
export function isProviderPlayableOnOrigin(
  providerId: string | null | undefined,
  origin?: string,
): boolean {
  const adapter = getStreamProviderAdapter(providerId);
  if (!adapter) return false;
  return adapter.supportsOrigin(getRuntimeOrigin(origin));
}

export function filterAuthorizedServers<T extends RawStreamServer>(
  servers: T[] | null | undefined,
  origin?: string,
): T[] {
  if (!Array.isArray(servers) || servers.length === 0) return [];
  const activeOrigin = getRuntimeOrigin(origin);
  const authorized: T[] = [];

  for (const server of servers) {
    const adapter = getStreamProviderAdapter(server?.provider);
    if (!adapter || !adapter.supportsOrigin(activeOrigin)) continue;

    const rawSources = Array.isArray(server?.sources) ? server.sources : [];
    const normalizedSources = rawSources
      .map((source) =>
        adapter.normalizeSource ? adapter.normalizeSource(source, server) : source,
      )
      .filter(
        (source): source is RawStreamSource =>
          Boolean(source?.url) && source?.verification !== 'unsupported',
      );

    if (normalizedSources.length > 0) {
      authorized.push({
        ...server,
        sources: normalizedSources,
      });
    }
  }

  return authorized;
}

export function filterAuthorizedStreamSources<T extends RawStreamSource>(
  sources: T[] | null | undefined,
  servers: RawStreamServer[] | null | undefined = [],
  origin?: string,
): T[] {
  if (!Array.isArray(sources) || sources.length === 0) return [];
  const activeOrigin = getRuntimeOrigin(origin);

  // Build URL -> provider map from the accompanying servers list when
  // individual /stream source items omit `provider`.
  const urlProviderMap = new Map<string, string>();
  for (const srv of Array.isArray(servers) ? servers : []) {
    if (!srv?.provider) continue;
    for (const s of srv.sources ?? []) {
      if (s?.url) urlProviderMap.set(s.url, srv.provider);
    }
  }
  const defaultProvider =
    Array.isArray(servers) && servers.length > 0 ? servers[0]?.provider : undefined;

  return sources.filter((source) => {
    if (!source?.url || source.verification === 'unsupported') return false;
    const providerId =
      source.provider || urlProviderMap.get(source.url) || defaultProvider;
    return isProviderPlayableOnOrigin(providerId, activeOrigin);
  });
}
