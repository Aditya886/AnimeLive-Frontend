import { describe, expect, it } from 'vitest';
import {
  CloudflareStreamProviderAdapter,
  MuxProviderAdapter,
} from '../licensedProviders';
import {
  OfficialYouTubeProvider,
  buildOfficialYouTubeEmbedUrl,
  isValidYouTubeVideoId,
} from '../officialEmbedProvider';
import { isSourceLicensedForPlayback } from '../streamProviderAdapter';

describe('OfficialYouTubeProvider & Licensed Providers', () => {
  it('enforces territory restrictions and license expiry windows', () => {
    const now = Date.parse('2026-12-19T12:00:00Z');
    expect(
      isSourceLicensedForPlayback(
        {
          enabled: true,
          license_start_date: '2026-01-01T00:00:00Z',
          license_expiry_date: '2027-01-01T00:00:00Z',
          territory_restrictions: { allowedCountries: ['US', 'IN'] },
        },
        { countryCode: 'IN', now },
      ),
    ).toEqual({ allowed: true, reason: 'licensed' });

    expect(
      isSourceLicensedForPlayback(
        {
          enabled: true,
          territory_restrictions: { allowedCountries: ['US'] },
        },
        { countryCode: 'JP', now },
      ),
    ).toEqual({ allowed: false, reason: 'territory_not_allowed' });

    expect(
      isSourceLicensedForPlayback(
        {
          enabled: true,
          license_expiry_date: '2026-06-01T00:00:00Z',
        },
        { now },
      ),
    ).toEqual({ allowed: false, reason: 'license_expired' });
  });

  it('supports official YouTube embeds and rejects unavailable, non-embeddable, or restricted entries', async () => {
    expect(isValidYouTubeVideoId('dQw4w9WgXcQ')).toBe(true);
    expect(isValidYouTubeVideoId('invalid')).toBe(false);
    expect(buildOfficialYouTubeEmbedUrl('dQw4w9WgXcQ')).toContain(
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    );

    const unconfigured = new OfficialYouTubeProvider();
    expect(unconfigured.authorizationStatus).toBe('unconfigured');

    const yt = new OfficialYouTubeProvider({
      catalog: [
        {
          anime_id: 21087,
          episode_number: 1,
          provider_id: 'youtube-official',
          playback_type: 'embed',
          playback_reference: 'dQw4w9WgXcQ',
          videoId: 'dQw4w9WgXcQ',
          embeddable: true,
          available: true,
          enabled: true,
          territory_restrictions: { blockedCountries: ['KP'] },
        },
        {
          anime_id: 21087,
          episode_number: 2,
          provider_id: 'youtube-official',
          playback_type: 'embed',
          playback_reference: 'abc12345678',
          videoId: 'abc12345678',
          embeddable: false,
          available: true,
          enabled: true,
        },
        {
          anime_id: 21087,
          episode_number: 3,
          provider_id: 'youtube-official',
          playback_type: 'embed',
          playback_reference: 'xyz12345678',
          videoId: 'xyz12345678',
          embeddable: true,
          available: false,
          enabled: true,
        },
      ],
    });

    expect(yt.authorizationStatus).toBe('authorized');
    expect(await yt.getEpisodes(21087)).toHaveLength(3);

    const ep1Us = await yt.getSources(21087, 1, { countryCode: 'US' });
    expect(ep1Us).toHaveLength(1);
    expect(ep1Us[0].verification).toBe('official_embed');
    expect(await yt.validateSource(ep1Us[0])).toEqual({
      valid: true,
      reason: 'official_youtube_embed',
    });

    // Blocked country, non-embeddable ep2, and unavailable ep3 are excluded
    expect(await yt.getSources(21087, 1, { countryCode: 'KP' })).toEqual([]);
    expect(await yt.getSources(21087, 2, { countryCode: 'US' })).toEqual([]);
    expect(await yt.getSources(21087, 3, { countryCode: 'US' })).toEqual([]);
  });

  it('keeps Mux and Cloudflare Stream unconfigured without credentials and exposes HLS + tracks when authorized', async () => {
    const emptyMux = new MuxProviderAdapter();
    expect(emptyMux.authorizationStatus).toBe('unconfigured');
    expect(await emptyMux.getSources(21087, 1)).toEqual([]);

    const emptyCf = new CloudflareStreamProviderAdapter();
    expect(emptyCf.authorizationStatus).toBe('unconfigured');
    expect(await emptyCf.getSources(21087, 1)).toEqual([]);

    const mux = new MuxProviderAdapter({
      hasCredentials: true,
      records: [
        {
          anime_id: 21087,
          episode_number: 1,
          provider_id: 'mux',
          playback_type: 'hls',
          playback_reference: 'mux-id-1',
          playback_id: 'muxPlayback123',
          enabled: true,
          subtitles: [{ url: 'https://cdn.example/en.vtt', lang: 'en', label: 'English' }],
          audio_tracks: [{ lang: 'hi', label: 'Hindi' }],
        },
      ],
    });
    expect(mux.authorizationStatus).toBe('authorized');
    const muxSources = await mux.getSources(21087, 1);
    expect(muxSources).toHaveLength(1);
    expect(muxSources[0].url).toBe('https://stream.mux.com/muxPlayback123.m3u8');
    expect(await mux.validateSource(muxSources[0])).toEqual({
      valid: true,
      reason: 'valid_mux_hls_url',
    });
    expect(await mux.getSubtitles(21087, 1)).toHaveLength(1);
    expect(await mux.getAudioTracks(21087, 1)).toEqual([{ lang: 'hi', label: 'Hindi' }]);

    const cf = new CloudflareStreamProviderAdapter({
      hasCredentials: true,
      records: [
        {
          anime_id: 21087,
          episode_number: 1,
          provider_id: 'cloudflare-stream',
          playback_type: 'hls',
          playback_reference: 'cf-uid-1',
          playback_id: 'videoUid999',
          customer_subdomain: 'abc123',
          enabled: true,
        },
      ],
    });
    expect(cf.authorizationStatus).toBe('authorized');
    const cfSources = await cf.getSources(21087, 1);
    expect(cfSources[0].url).toBe(
      'https://customer-abc123.cloudflarestream.com/videoUid999/manifest/video.m3u8',
    );
    expect(await cf.validateSource(cfSources[0])).toEqual({
      valid: true,
      reason: 'valid_cf_stream_hls_url',
    });
  });
});
