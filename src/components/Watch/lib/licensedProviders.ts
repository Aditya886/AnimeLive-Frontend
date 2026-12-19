import {
  isSourceLicensedForPlayback,
  type AudioTrackDescriptor,
  type EpisodeDescriptor,
  type LicensedSourceRecord,
  type ProviderLifecycleStatus,
  type RawStreamSource,
  type RawSubtitleTrack,
  type UnifiedPlaybackFormat,
  type UnifiedProviderContract,
} from './streamProviderAdapter';
import { isHlsManifestUrl } from './watchBufferPolicy';

export interface LicensedCdnSourceRecord extends LicensedSourceRecord {
  playback_id: string;
  customer_subdomain?: string;
  subtitles?: RawSubtitleTrack[];
  audio_tracks?: AudioTrackDescriptor[];
}

export class MuxProviderAdapter implements UnifiedProviderContract {
  readonly providerId = 'mux';
  readonly providerName = 'Mux Video';
  readonly supportedCountries: string[];
  readonly supportedFormats: UnifiedPlaybackFormat[] = ['hls'];
  readonly priority: number;
  readonly enabled: boolean;
  readonly authorizationStatus: ProviderLifecycleStatus;
  private readonly records: LicensedCdnSourceRecord[];

  constructor(options?: {
    records?: LicensedCdnSourceRecord[];
    supportedCountries?: string[];
    priority?: number;
    enabled?: boolean;
    hasCredentials?: boolean;
  }) {
    this.records = (options?.records ?? []).filter(
      (r) => r.provider_id === 'mux',
    );
    this.supportedCountries = options?.supportedCountries ?? [];
    this.priority = options?.priority ?? 1;
    const configured = Boolean(options?.hasCredentials && this.records.length > 0);
    this.enabled = options?.enabled ?? configured;
    this.authorizationStatus = configured && this.enabled ? 'authorized' : 'unconfigured';
  }

  async getEpisodes(animeId: number): Promise<EpisodeDescriptor[]> {
    return this.records
      .filter((r) => r.anime_id === animeId && r.enabled)
      .map((r) => ({
        animeId: r.anime_id,
        episodeNumber: r.episode_number,
      }));
  }

  async getSources(
    animeId: number,
    episodeNumber: number,
    options?: { countryCode?: string },
  ): Promise<RawStreamSource[]> {
    if (this.authorizationStatus !== 'authorized' || !this.enabled) return [];
    const out: RawStreamSource[] = [];
    for (const rec of this.records) {
      if (rec.anime_id !== animeId || rec.episode_number !== episodeNumber) {
        continue;
      }
      if (!rec.playback_id || !isSourceLicensedForPlayback(rec, options).allowed) {
        continue;
      }
      out.push({
        url: `https://stream.mux.com/${encodeURIComponent(rec.playback_id)}.m3u8`,
        type: 'hls',
        quality: 'auto',
        verification: 'direct',
        provider: this.providerId,
        subtitles: rec.subtitles ?? [],
      });
    }
    return out;
  }

  async validateSource(
    source: RawStreamSource,
  ): Promise<{ valid: boolean; reason: string }> {
    const url = String(source?.url || '').trim();
    if (!url || !isHlsManifestUrl(url)) {
      return { valid: false, reason: 'invalid_mux_hls_url' };
    }
    try {
      const parsed = new URL(url);
      if (parsed.hostname !== 'stream.mux.com') {
        return { valid: false, reason: 'unexpected_mux_host' };
      }
      return { valid: true, reason: 'valid_mux_hls_url' };
    } catch {
      return { valid: false, reason: 'malformed_mux_url' };
    }
  }

  async getSubtitles(
    animeId: number,
    episodeNumber: number,
  ): Promise<RawSubtitleTrack[]> {
    const rec = this.records.find(
      (r) => r.anime_id === animeId && r.episode_number === episodeNumber,
    );
    return rec?.subtitles ?? [];
  }

  async getAudioTracks(
    animeId: number,
    episodeNumber: number,
  ): Promise<AudioTrackDescriptor[]> {
    const rec = this.records.find(
      (r) => r.anime_id === animeId && r.episode_number === episodeNumber,
    );
    return rec?.audio_tracks ?? [];
  }
}

export class CloudflareStreamProviderAdapter implements UnifiedProviderContract {
  readonly providerId = 'cloudflare-stream';
  readonly providerName = 'Cloudflare Stream';
  readonly supportedCountries: string[];
  readonly supportedFormats: UnifiedPlaybackFormat[] = ['hls', 'dash'];
  readonly priority: number;
  readonly enabled: boolean;
  readonly authorizationStatus: ProviderLifecycleStatus;
  private readonly records: LicensedCdnSourceRecord[];

  constructor(options?: {
    records?: LicensedCdnSourceRecord[];
    supportedCountries?: string[];
    priority?: number;
    enabled?: boolean;
    hasCredentials?: boolean;
  }) {
    this.records = (options?.records ?? []).filter(
      (r) => r.provider_id === 'cloudflare-stream',
    );
    this.supportedCountries = options?.supportedCountries ?? [];
    this.priority = options?.priority ?? 2;
    const configured = Boolean(options?.hasCredentials && this.records.length > 0);
    this.enabled = options?.enabled ?? configured;
    this.authorizationStatus = configured && this.enabled ? 'authorized' : 'unconfigured';
  }

  async getEpisodes(animeId: number): Promise<EpisodeDescriptor[]> {
    return this.records
      .filter((r) => r.anime_id === animeId && r.enabled)
      .map((r) => ({
        animeId: r.anime_id,
        episodeNumber: r.episode_number,
      }));
  }

  async getSources(
    animeId: number,
    episodeNumber: number,
    options?: { countryCode?: string },
  ): Promise<RawStreamSource[]> {
    if (this.authorizationStatus !== 'authorized' || !this.enabled) return [];
    const out: RawStreamSource[] = [];
    for (const rec of this.records) {
      if (rec.anime_id !== animeId || rec.episode_number !== episodeNumber) {
        continue;
      }
      if (
        !rec.playback_id ||
        !rec.customer_subdomain ||
        !isSourceLicensedForPlayback(rec, options).allowed
      ) {
        continue;
      }
      out.push({
        url: `https://customer-${encodeURIComponent(rec.customer_subdomain)}.cloudflarestream.com/${encodeURIComponent(rec.playback_id)}/manifest/video.m3u8`,
        type: 'hls',
        quality: 'auto',
        verification: 'direct',
        provider: this.providerId,
        subtitles: rec.subtitles ?? [],
      });
    }
    return out;
  }

  async validateSource(
    source: RawStreamSource,
  ): Promise<{ valid: boolean; reason: string }> {
    const url = String(source?.url || '').trim();
    if (!url || !isHlsManifestUrl(url)) {
      return { valid: false, reason: 'invalid_cf_stream_hls_url' };
    }
    try {
      const parsed = new URL(url);
      if (!parsed.hostname.endsWith('.cloudflarestream.com')) {
        return { valid: false, reason: 'unexpected_cf_stream_host' };
      }
      return { valid: true, reason: 'valid_cf_stream_hls_url' };
    } catch {
      return { valid: false, reason: 'malformed_cf_stream_url' };
    }
  }

  async getSubtitles(
    animeId: number,
    episodeNumber: number,
  ): Promise<RawSubtitleTrack[]> {
    const rec = this.records.find(
      (r) => r.anime_id === animeId && r.episode_number === episodeNumber,
    );
    return rec?.subtitles ?? [];
  }

  async getAudioTracks(
    animeId: number,
    episodeNumber: number,
  ): Promise<AudioTrackDescriptor[]> {
    const rec = this.records.find(
      (r) => r.anime_id === animeId && r.episode_number === episodeNumber,
    );
    return rec?.audio_tracks ?? [];
  }
}
