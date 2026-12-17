import { describe, expect, it } from 'vitest';
import {
  HINDI_UNAVAILABLE_MESSAGE,
  applyHlsAudioLanguage,
  buildAudioLanguageOptions,
  classifyAudioTrackLanguage,
  collectAuthorizedAudioStreams,
  detectHlsAudioTracks,
  selectAudioTrackByLanguage,
  type AuthorizedAudioProvider,
} from '../audioLanguage';

describe('audioLanguage', () => {
  it('detects Japanese, Hindi, and English tracks from HLS metadata without relabeling Japanese as Hindi', () => {
    const rawTracks = [
      { id: 0, name: 'Japanese (Original)', lang: 'ja', default: true },
      { id: 1, name: 'Hindi Dub', lang: 'hi', default: false },
      { id: 2, name: 'English', lang: 'en', default: false },
      { id: 3, name: 'Spanish', lang: 'es', default: false },
    ];

    const detected = detectHlsAudioTracks(rawTracks);
    expect(detected).toEqual([
      { id: 0, language: 'japanese', name: 'Japanese (Original)', lang: 'ja', isDefault: true },
      { id: 1, language: 'hindi', name: 'Hindi Dub', lang: 'hi', isDefault: false },
      { id: 2, language: 'english', name: 'English', lang: 'en', isDefault: false },
    ]);

    expect(classifyAudioTrackLanguage({ lang: 'ja', name: 'Audio 1' })).toBe('japanese');
    expect(classifyAudioTrackLanguage({ lang: 'und', name: 'Track 1' })).toBeNull();
  });

  it('switches HLS audio track without restarting playback and preserves selection across quality changes', () => {
    const fakeHls = {
      audioTrack: 0,
      audioTracks: [
        { id: 0, name: 'Japanese', lang: 'ja', default: true },
        { id: 1, name: 'Hindi', lang: 'hi', default: false },
        { id: 2, name: 'English', lang: 'en', default: false },
      ],
    };

    const switched = applyHlsAudioLanguage(fakeHls, 'hindi');
    expect(switched.switched).toBe(true);
    expect(switched.track?.language).toBe('hindi');
    expect(fakeHls.audioTrack).toBe(1);

    // Simulate quality switch resetting or re-checking audio track
    fakeHls.audioTrack = 0;
    const preserved = applyHlsAudioLanguage(fakeHls, 'hindi');
    expect(preserved.switched).toBe(true);
    expect(fakeHls.audioTrack).toBe(1);
  });

  it('reports Hindi audio as unavailable when missing and never falls back to Japanese as Hindi', () => {
    expect(HINDI_UNAVAILABLE_MESSAGE).toBe(
      'Hindi audio is not available for this episode.',
    );

    const detected = detectHlsAudioTracks([
      { id: 0, name: 'Japanese', lang: 'ja', default: true },
    ]);
    expect(selectAudioTrackByLanguage(detected, 'hindi')).toBeNull();

    const options = buildAudioLanguageOptions({
      detectedTracks: detected,
      selectedLanguage: 'japanese',
      streamLang: 'sub',
    });
    expect(options).toEqual([
      { language: 'japanese', label: 'Japanese', available: true, selected: true },
      { language: 'hindi', label: 'Hindi', available: false, selected: false },
      { language: 'english', label: 'English', available: false, selected: false },
    ]);
  });

  it('collects only authorized audio streams from provider interface', async () => {
    const provider: AuthorizedAudioProvider = {
      id: 'authorized-partner',
      name: 'Authorized Partner',
      async getAudioStreams() {
        return [
          {
            language: 'hindi',
            url: 'https://cdn.example.com/anime/ep1-hi.m3u8',
            type: 'hls',
            provider: 'authorized-partner',
            authorized: true,
          },
          {
            language: 'english',
            url: 'https://cdn.example.com/anime/ep1-en.m3u8',
            type: 'hls',
            provider: 'authorized-partner',
            authorized: false,
          },
        ];
      },
    };

    const streams = await collectAuthorizedAudioStreams([provider], {
      animeId: 21,
      episode: 1,
    });
    expect(streams).toHaveLength(1);
    expect(streams[0].language).toBe('hindi');
    expect(streams[0].authorized).toBe(true);
  });
});
