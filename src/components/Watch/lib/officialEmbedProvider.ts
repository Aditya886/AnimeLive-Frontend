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

export interface OfficialYouTubeEpisodeEntry extends LicensedSourceRecord {
  videoId: string;
  title?: string;
  embeddable: boolean;
  available?: boolean;
}

const YOUTUBE_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export function isValidYouTubeVideoId(videoId: string): boolean {
  return YOUTUBE_VIDEO_ID_PATTERN.test(String(videoId || '').trim());
}

export function buildOfficialYouTubeEmbedUrl(
  videoId: string,
  options?: { autoplay?: boolean; privacyEnhanced?: boolean },
): string {
  const cleanId = String(videoId || '').trim();
  if (!isValidYouTubeVideoId(cleanId)) {
    throw new Error('Invalid official YouTube video ID.');
  }
  const host =
    options?.privacyEnhanced === false
      ? 'https://www.youtube.com'
      : 'https://www.youtube-nocookie.com';
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    enablejsapi: '1',
  });
  if (options?.autoplay) params.set('autoplay', '1');
  return `${host}/embed/${cleanId}?${params.toString()}`;
}

/**
 * Official YouTube Embed Provider Adapter for rights-holder distributed
 * anime episodes. Uses the official YouTube embedded player only; never
 * extracts, downloads, rehosts, or bypasses ads/restrictions.
 */
export class OfficialYouTubeProvider implements UnifiedProviderContract {
  readonly providerId = 'youtube-official';
  readonly providerName = 'YouTube (Official Embed)';
  readonly supportedCountries: string[];
  readonly supportedFormats: UnifiedPlaybackFormat[] = ['embed'];
  readonly priority: number;
  readonly enabled: boolean;
  readonly authorizationStatus: ProviderLifecycleStatus;

  private readonly catalog: OfficialYouTubeEpisodeEntry[];

  constructor(options?: {
    catalog?: OfficialYouTubeEpisodeEntry[];
    supportedCountries?: string[];
    priority?: number;
    enabled?: boolean;
  }) {
    this.catalog = (options?.catalog ?? []).filter(
      (item) => item.provider_id === 'youtube-official',
    );
    this.supportedCountries = options?.supportedCountries ?? [];
    this.priority = options?.priority ?? 4;
    this.enabled = options?.enabled ?? this.catalog.length > 0;
    this.authorizationStatus =
      this.enabled && this.catalog.length > 0 ? 'authorized' : 'unconfigured';
  }

  async getEpisodes(animeId: number): Promise<EpisodeDescriptor[]> {
    return this.catalog
      .filter((e) => e.anime_id === animeId && e.enabled)
      .map((e) => ({
        animeId: e.anime_id,
        episodeNumber: e.episode_number,
        title: e.title,
      }));
  }

  async getSources(
    animeId: number,
    episodeNumber: number,
    options?: { countryCode?: string },
  ): Promise<RawStreamSource[]> {
    if (!this.enabled || this.authorizationStatus !== 'authorized') return [];

    const out: RawStreamSource[] = [];
    for (const entry of this.catalog) {
      if (
        entry.anime_id !== animeId ||
        entry.episode_number !== episodeNumber
      ) {
        continue;
      }
      if (entry.available === false || !entry.embeddable) continue;
      if (!isValidYouTubeVideoId(entry.videoId)) continue;

      const licenseCheck = isSourceLicensedForPlayback(entry, {
        countryCode: options?.countryCode,
      });
      if (!licenseCheck.allowed) continue;

      out.push({
        url: buildOfficialYouTubeEmbedUrl(entry.videoId),
        type: 'embed',
        quality: 'auto',
        verification: 'official_embed',
        provider: this.providerId,
      });
    }
    return out;
  }

  async validateSource(
    source: RawStreamSource,
  ): Promise<{ valid: boolean; reason: string }> {
    const rawUrl = String(source?.url || '').trim();
    if (!rawUrl || source?.type !== 'embed') {
      return { valid: false, reason: 'invalid_embed_source' };
    }
    try {
      const parsed = new URL(rawUrl);
      const isOfficialHost =
        parsed.hostname === 'www.youtube-nocookie.com' ||
        parsed.hostname === 'www.youtube.com';
      const match = parsed.pathname.match(/^\/embed\/([A-Za-z0-9_-]{11})$/);
      if (!isOfficialHost || !match) {
        return { valid: false, reason: 'non_official_youtube_embed' };
      }
      return { valid: true, reason: 'official_youtube_embed' };
    } catch {
      return { valid: false, reason: 'malformed_embed_url' };
    }
  }

  async getSubtitles(): Promise<RawSubtitleTrack[]> {
    // Official YouTube embeds manage captions inside the official iframe player.
    return [];
  }

  async getAudioTracks(): Promise<AudioTrackDescriptor[]> {
    return [];
  }
}
