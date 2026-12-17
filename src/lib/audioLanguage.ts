export type AudioLanguage = 'japanese' | 'hindi' | 'english';

export const AUDIO_LANGUAGE_LABELS: Record<AudioLanguage, string> = {
  japanese: 'Japanese',
  hindi: 'Hindi',
  english: 'English',
};

export const AUDIO_LANGUAGES: readonly AudioLanguage[] = [
  'japanese',
  'hindi',
  'english',
] as const;

export const HINDI_UNAVAILABLE_MESSAGE =
  'Hindi audio is not available for this episode.';

export interface HlsAudioTrackLike {
  id?: number;
  name?: string;
  lang?: string;
  groupId?: string;
  default?: boolean;
}

export interface DetectedAudioTrack {
  id: number;
  language: AudioLanguage;
  name: string;
  lang: string;
  isDefault: boolean;
}

export interface AuthorizedAudioStream {
  language: AudioLanguage;
  url: string;
  type?: 'hls' | 'native';
  provider: string;
  label?: string;
  authorized: boolean;
}

export interface AuthorizedAudioProvider {
  readonly id: string;
  readonly name: string;
  getAudioStreams(params: {
    animeId: number;
    episode: number;
    signal?: AbortSignal;
  }): Promise<AuthorizedAudioStream[]>;
}

/**
 * Maps an HLS audio track's metadata strictly to Japanese, Hindi, or English.
 * Never labels Japanese or unrecognized tracks as Hindi.
 */
export function classifyAudioTrackLanguage(
  track: Pick<HlsAudioTrackLike, 'lang' | 'name'>,
): AudioLanguage | null {
  const lang = String(track.lang || '').trim().toLowerCase();
  const name = String(track.name || '').trim().toLowerCase();

  if (
    lang === 'hi' ||
    lang === 'hin' ||
    lang === 'hindi' ||
    lang.startsWith('hi-') ||
    /\bhindi\b|\bhin\b/.test(name)
  ) {
    return 'hindi';
  }

  if (
    lang === 'ja' ||
    lang === 'jp' ||
    lang === 'jpn' ||
    lang === 'japanese' ||
    lang.startsWith('ja-') ||
    /\bjapanese\b|\bjpn\b|\boriginal\b/.test(name)
  ) {
    return 'japanese';
  }

  if (
    lang === 'en' ||
    lang === 'eng' ||
    lang === 'english' ||
    lang.startsWith('en-') ||
    /\benglish\b|\beng\b/.test(name)
  ) {
    return 'english';
  }

  return null;
}

export function detectHlsAudioTracks(
  hlsAudioTracks: readonly HlsAudioTrackLike[],
): DetectedAudioTrack[] {
  if (!Array.isArray(hlsAudioTracks)) return [];
  const detected: DetectedAudioTrack[] = [];

  hlsAudioTracks.forEach((track, index) => {
    const language = classifyAudioTrackLanguage(track);
    if (!language) return;
    const id = typeof track.id === 'number' && Number.isFinite(track.id) ? track.id : index;
    detected.push({
      id,
      language,
      name: String(track.name || AUDIO_LANGUAGE_LABELS[language]),
      lang: String(track.lang || ''),
      isDefault: Boolean(track.default),
    });
  });

  return detected;
}

export function selectAudioTrackByLanguage(
  tracks: readonly DetectedAudioTrack[],
  targetLanguage: AudioLanguage,
): DetectedAudioTrack | null {
  return tracks.find((t) => t.language === targetLanguage) ?? null;
}

export function resolveInitialAudioLanguage(
  streamLang: 'sub' | 'dub' = 'sub',
  preferred?: AudioLanguage | null,
): AudioLanguage {
  if (preferred && AUDIO_LANGUAGES.includes(preferred)) {
    return preferred;
  }
  return streamLang === 'dub' ? 'english' : 'japanese';
}

export function buildAudioLanguageOptions({
  detectedTracks,
  selectedLanguage,
  streamLang = 'sub',
  authorizedStreams = [],
}: {
  detectedTracks: readonly DetectedAudioTrack[];
  selectedLanguage: AudioLanguage;
  streamLang?: 'sub' | 'dub';
  authorizedStreams?: readonly AuthorizedAudioStream[];
}): { language: AudioLanguage; label: string; available: boolean; selected: boolean }[] {
  return AUDIO_LANGUAGES.map((language) => {
    const inHls = detectedTracks.some((t) => t.language === language);
    const inAuthorized = authorizedStreams.some(
      (s) => s.authorized && Boolean(s.url) && s.language === language,
    );
    const matchesPrimaryPool =
      (language === 'japanese' && streamLang === 'sub') ||
      (language === 'english' && streamLang === 'dub');

    return {
      language,
      label: AUDIO_LANGUAGE_LABELS[language],
      available: inHls || inAuthorized || matchesPrimaryPool,
      selected: selectedLanguage === language,
    };
  });
}

/**
 * Re-applies the selected audio track on an active hls.js instance without
 * interrupting playback (for example after quality-level switching).
 */
export function applyHlsAudioLanguage(
  hls: { audioTracks?: HlsAudioTrackLike[]; audioTrack: number } | null | undefined,
  targetLanguage: AudioLanguage,
): { switched: boolean; track: DetectedAudioTrack | null } {
  if (!hls || !Array.isArray(hls.audioTracks)) {
    return { switched: false, track: null };
  }
  const detected = detectHlsAudioTracks(hls.audioTracks);
  const match = selectAudioTrackByLanguage(detected, targetLanguage);
  if (!match) {
    return { switched: false, track: null };
  }
  if (hls.audioTrack !== match.id) {
    hls.audioTrack = match.id;
  }
  return { switched: true, track: match };
}

export async function collectAuthorizedAudioStreams(
  providers: readonly AuthorizedAudioProvider[],
  params: { animeId: number; episode: number; signal?: AbortSignal },
): Promise<AuthorizedAudioStream[]> {
  if (!Array.isArray(providers) || providers.length === 0) return [];
  const results = await Promise.allSettled(
    providers.map((provider) => provider.getAudioStreams(params)),
  );
  const streams: AuthorizedAudioStream[] = [];
  for (const res of results) {
    if (res.status !== 'fulfilled' || !Array.isArray(res.value)) continue;
    for (const item of res.value) {
      if (item && item.authorized === true && typeof item.url === 'string' && item.url.trim()) {
        streams.push(item);
      }
    }
  }
  return streams;
}
