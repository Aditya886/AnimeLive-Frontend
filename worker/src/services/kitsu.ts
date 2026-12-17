export interface NormalizedAnime {
  id: number;
  title: {
    romaji: string | null;
    english: string | null;
    native: string | null;
    userPreferred: string | null;
  };
  coverImage: {
    extraLarge: string | null;
    large: string | null;
    medium: string | null;
    color: string | null;
  };
  bannerImage: string | null;
  format: string | null;
  status: string | null;
  episodes: number | null;
  duration: number | null;
  genres: string[];
  averageScore: number | null;
  popularity: number | null;
  description: string | null;
  season: string | null;
  seasonYear: number | null;
  isAdult: boolean;
  sourceProvider?: 'anilist' | 'kitsu';
}

export interface NormalizedEpisode {
  number: number;
  title: string | null;
  thumbnail: string | null;
  airedAt: string | null;
  duration: number | null;
  filler: boolean;
  recap: boolean;
}

const KITSU_BASE = 'https://kitsu.io/api/edge';
const KITSU_CACHE_TTL_MS = 10 * 60 * 1000;

const kitsuCache = new Map<string, { data: unknown; fetchedAt: number }>();
const kitsuInflight = new Map<string, Promise<unknown>>();
const anilistToKitsuId = new Map<number, number>();

export function resetKitsuCacheForTests(): void {
  kitsuCache.clear();
  kitsuInflight.clear();
  anilistToKitsuId.clear();
}

async function kitsuGet<T>(path: string): Promise<T> {
  const now = Date.now();
  const cached = kitsuCache.get(path);
  if (cached && now - cached.fetchedAt < KITSU_CACHE_TTL_MS) {
    return cached.data as T;
  }
  const pending = kitsuInflight.get(path);
  if (pending) return pending as Promise<T>;

  const p = (async () => {
    const res = await fetch(`${KITSU_BASE}${path}`, {
      headers: {
        Accept: 'application/vnd.api+json',
      },
    });
    if (!res.ok) {
      throw new Error(`kitsu ${res.status}`);
    }
    const data = (await res.json()) as T;
    kitsuCache.set(path, { data, fetchedAt: Date.now() });
    return data;
  })().finally(() => {
    kitsuInflight.delete(path);
  });

  kitsuInflight.set(path, p);
  return p;
}

interface KitsuResource {
  id: string;
  type: string;
  attributes: {
    canonicalTitle?: string;
    titles?: { en?: string; en_jp?: string; ja_jp?: string };
    synopsis?: string;
    description?: string;
    subtype?: string;
    status?: string;
    episodeCount?: number | null;
    episodeLength?: number | null;
    averageRating?: string | null;
    userCount?: number | null;
    startDate?: string | null;
    nsfw?: boolean;
    posterImage?: {
      original?: string;
      large?: string;
      medium?: string;
      small?: string;
    } | null;
    coverImage?: { original?: string; large?: string } | null;
    number?: number;
    airdate?: string | null;
    length?: number | null;
    thumbnail?: { original?: string } | null;
    title?: string;
  };
}

function mapKitsuStatus(status?: string): string | null {
  switch ((status || '').toLowerCase()) {
    case 'current':
      return 'RELEASING';
    case 'finished':
      return 'FINISHED';
    case 'upcoming':
    case 'tba':
      return 'NOT_YET_RELEASED';
    default:
      return null;
  }
}

function mapKitsuFormat(subtype?: string): string | null {
  const s = (subtype || '').toUpperCase();
  if (!s) return null;
  if (s === 'TV' || s === 'MOVIE' || s === 'OVA' || s === 'ONA' || s === 'SPECIAL' || s === 'MUSIC') {
    return s;
  }
  return s;
}

function deriveSeason(startDate?: string | null): {
  season: string | null;
  seasonYear: number | null;
} {
  if (!startDate || !/^\d{4}-\d{2}/.test(startDate)) {
    return { season: null, seasonYear: null };
  }
  const year = Number(startDate.slice(0, 4));
  const month = Number(startDate.slice(5, 7));
  let season: string | null = null;
  if (month >= 1 && month <= 3) season = 'WINTER';
  else if (month >= 4 && month <= 6) season = 'SPRING';
  else if (month >= 7 && month <= 9) season = 'SUMMER';
  else if (month >= 10 && month <= 12) season = 'FALL';
  return { season, seasonYear: Number.isFinite(year) ? year : null };
}

export function normalizeKitsuAnime(
  res: KitsuResource,
  anilistIdOverride?: number,
  genres: string[] = [],
): NormalizedAnime {
  const a = res.attributes || {};
  const romaji = a.titles?.en_jp || a.canonicalTitle || null;
  const english = a.titles?.en || null;
  const native = a.titles?.ja_jp || null;
  const userPreferred = a.canonicalTitle || english || romaji || null;
  const scoreRaw = a.averageRating ? Number(a.averageRating) : NaN;
  const averageScore = Number.isFinite(scoreRaw) ? Math.round(scoreRaw) : null;
  const { season, seasonYear } = deriveSeason(a.startDate);

  return {
    id: anilistIdOverride || Number(res.id),
    title: { romaji, english, native, userPreferred },
    coverImage: {
      extraLarge: a.posterImage?.original || a.posterImage?.large || null,
      large: a.posterImage?.large || a.posterImage?.medium || null,
      medium: a.posterImage?.medium || a.posterImage?.small || null,
      color: null,
    },
    bannerImage: a.coverImage?.original || a.coverImage?.large || null,
    format: mapKitsuFormat(a.subtype),
    status: mapKitsuStatus(a.status),
    episodes: typeof a.episodeCount === 'number' ? a.episodeCount : null,
    duration: typeof a.episodeLength === 'number' ? a.episodeLength : null,
    genres,
    averageScore,
    popularity: typeof a.userCount === 'number' ? a.userCount : null,
    description: a.synopsis || a.description || null,
    season,
    seasonYear,
    isAdult: Boolean(a.nsfw),
    sourceProvider: 'kitsu',
  };
}

export async function resolveKitsuIdFromAniList(anilistId: number): Promise<number | null> {
  const cached = anilistToKitsuId.get(anilistId);
  if (cached) return cached;
  try {
    const doc = await kitsuGet<{
      data?: Array<{ relationships?: { item?: { data?: { id?: string; type?: string } } } }>;
      included?: KitsuResource[];
    }>(
      `/mappings?filter[externalSite]=anilist/anime&filter[externalId]=${anilistId}&include=item`,
    );
    const includedItem = doc.included?.find((r) => r.type === 'anime');
    const relId =
      includedItem?.id || doc.data?.[0]?.relationships?.item?.data?.id;
    const num = relId ? Number(relId) : NaN;
    if (Number.isInteger(num) && num > 0) {
      anilistToKitsuId.set(anilistId, num);
      return num;
    }
  } catch {
    // mapping unavailable
  }
  return null;
}

export async function getKitsuAnimeByAniListId(
  anilistId: number,
): Promise<NormalizedAnime | null> {
  const kitsuId = await resolveKitsuIdFromAniList(anilistId);
  if (!kitsuId) return null;

  const doc = await kitsuGet<{
    data?: KitsuResource;
    included?: Array<{ type: string; attributes?: { title?: string } }>;
  }>(`/anime/${kitsuId}?include=categories`);
  if (!doc?.data) return null;

  const genres = (doc.included || [])
    .filter((i) => i.type === 'categories' && i.attributes?.title)
    .map((i) => i.attributes!.title!)
    .slice(0, 8);

  return normalizeKitsuAnime(doc.data, anilistId, genres);
}

export async function getKitsuEpisodesByAniListId(
  anilistId: number,
): Promise<NormalizedEpisode[]> {
  const kitsuId = await resolveKitsuIdFromAniList(anilistId);
  if (!kitsuId) return [];
  const doc = await kitsuGet<{ data?: KitsuResource[] }>(
    `/anime/${kitsuId}/episodes?page[limit]=20&sort=number`,
  );
  return (doc.data || [])
    .map((ep) => ({
      number: Number(ep.attributes?.number || 0),
      title: ep.attributes?.canonicalTitle || null,
      thumbnail: ep.attributes?.thumbnail?.original || null,
      airedAt: ep.attributes?.airdate || null,
      duration: typeof ep.attributes?.length === 'number' ? ep.attributes.length : null,
      filler: false,
      recap: false,
    }))
    .filter((ep) => ep.number > 0);
}

export async function getKitsuSimilarByGenres(
  genres: string[],
  limit = 12,
): Promise<NormalizedAnime[]> {
  if (genres.length === 0) return [];
  const cat = encodeURIComponent(genres[0].toLowerCase().replace(/\s+/g, '-'));
  const doc = await kitsuGet<{ data?: KitsuResource[] }>(
    `/anime?filter[categories]=${cat}&sort=-averageRating&page[limit]=${Math.min(20, limit)}`,
  );
  return (doc.data || []).map((r) => normalizeKitsuAnime(r));
}
