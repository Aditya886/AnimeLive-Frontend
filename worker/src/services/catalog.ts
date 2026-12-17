import type { Env } from '../types/env';
import { queryAniList } from './anilist';
import {
  getKitsuAnimeByAniListId,
  getKitsuEpisodesByAniListId,
  getKitsuSimilarByGenres,
  type NormalizedAnime,
  type NormalizedEpisode,
} from './kitsu';

export type AnimeCatalogResult =
  | { ok: true; media: NormalizedAnime }
  | { ok: false; status: 404 | 502; error: string };

export async function fetchAnimeCatalog(
  env: Env,
  id: number,
): Promise<AnimeCatalogResult> {
  const query = `query ($id: Int) { Media(id: $id, type: ANIME) { id title { romaji english native userPreferred } coverImage { extraLarge large medium color } bannerImage format status episodes duration genres averageScore popularity description season seasonYear nextAiringEpisode { episode airingAt } isAdult } }`;
  let sawNotFound = false;
  try {
    const res = await queryAniList(env, query, { id });
    const body = JSON.parse(res.body) as {
      data?: { Media?: NormalizedAnime | null };
      errors?: Array<{ status?: number; message?: string }>;
    };
    if (body?.data?.Media) {
      return { ok: true, media: { ...body.data.Media, sourceProvider: 'anilist' } };
    }
    if (
      body?.errors?.some((e) => e.status === 404) ||
      (body?.data && body.data.Media === null)
    ) {
      sawNotFound = true;
    }
  } catch {
    // Fall back to Kitsu when AniList is blocked/rate-limited/unavailable
  }

  if (sawNotFound) {
    return { ok: false, status: 404, error: 'anime not found' };
  }

  try {
    const kitsuMedia = await getKitsuAnimeByAniListId(id);
    if (kitsuMedia) return { ok: true, media: kitsuMedia };
  } catch {
    // Kitsu fallback also failed
  }

  return { ok: false, status: 502, error: 'failed to fetch anime metadata' };
}

export async function fetchEpisodesCatalog(
  env: Env,
  id: number,
): Promise<NormalizedEpisode[] | null> {
  // 1. AniZip (primary episode metadata source)
  try {
    const res = await fetch(`https://api.ani.zip/mappings?anilist_id=${id}`, {
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      const data = (await res.json()) as {
        episodes?: Record<
          string,
          {
            episode?: string;
            episodeNumber?: number;
            title?: { en?: string };
            image?: string;
            airDate?: string;
            runtime?: number;
          }
        >;
      };
      const epMap = data?.episodes || {};
      const episodes = Object.entries(epMap)
        .filter(([k]) => /^\d+$/.test(k))
        .map(([k, v]) => ({
          number: Number(v.episodeNumber || k),
          title: v.title?.en ?? null,
          thumbnail: v.image ?? null,
          airedAt: v.airDate ?? null,
          duration: v.runtime ?? null,
          filler: false,
          recap: false,
        }))
        .sort((a, b) => a.number - b.number);
      if (episodes.length > 0) return episodes;
    }
  } catch {
    // fall through
  }

  // 2. AniList episode count
  try {
    const query = `query ($id: Int) { Media(id: $id, type: ANIME) { episodes nextAiringEpisode { episode } } }`;
    const alRes = await queryAniList(env, query, { id });
    const alBody = JSON.parse(alRes.body) as {
      data?: { Media?: { episodes?: number; nextAiringEpisode?: { episode?: number } } };
    };
    const media = alBody?.data?.Media;
    if (media) {
      const count = media?.nextAiringEpisode?.episode
        ? Math.max(0, media.nextAiringEpisode.episode - 1)
        : Number(media?.episodes || 0);
      return Array.from({ length: Math.min(count, 2000) }, (_, i) => ({
        number: i + 1,
        title: null,
        thumbnail: null,
        airedAt: null,
        duration: null,
        filler: false,
        recap: false,
      }));
    }
  } catch {
    // fall through to Kitsu
  }

  // 3. Kitsu fallback
  try {
    const kitsuEps = await getKitsuEpisodesByAniListId(id);
    if (kitsuEps.length > 0) return kitsuEps;
    const anime = await getKitsuAnimeByAniListId(id);
    if (anime?.episodes && anime.episodes > 0) {
      return Array.from({ length: Math.min(anime.episodes, 2000) }, (_, i) => ({
        number: i + 1,
        title: null,
        thumbnail: null,
        airedAt: null,
        duration: null,
        filler: false,
        recap: false,
      }));
    }
  } catch {
    // exhausted
  }

  return null;
}

export async function fetchSimilarCatalog(
  env: Env,
  id: number,
  page = 1,
  perPage = 12,
): Promise<{ media: NormalizedAnime[]; pageInfo: Record<string, unknown> } | null> {
  const query = `query ($id: Int, $page: Int, $perPage: Int) {
    Media(id: $id, type: ANIME) {
      recommendations(page: $page, perPage: $perPage, sort: RATING_DESC) {
        pageInfo { total currentPage lastPage hasNextPage perPage }
        nodes {
          mediaRecommendation {
            id title { romaji english native userPreferred }
            coverImage { extraLarge large medium color }
            format status episodes averageScore isAdult
          }
        }
      }
    }
  }`;
  try {
    const res = await queryAniList(env, query, { id, page, perPage });
    const body = JSON.parse(res.body) as {
      data?: {
        Media?: {
          recommendations?: {
            pageInfo?: Record<string, unknown>;
            nodes?: { mediaRecommendation?: NormalizedAnime }[];
          };
        };
      };
    };
    const recs = body?.data?.Media?.recommendations;
    if (recs) {
      const media = (recs.nodes || [])
        .map((n) => n.mediaRecommendation)
        .filter((m): m is NormalizedAnime => Boolean(m));
      return { media, pageInfo: recs.pageInfo || {} };
    }
  } catch {
    // Fall back to Kitsu genre similarity
  }

  const anime = await getKitsuAnimeByAniListId(id);
  if (!anime || anime.genres.length === 0) return null;
  const media = await getKitsuSimilarByGenres(anime.genres, perPage);
  return {
    media,
    pageInfo: { currentPage: page, perPage, hasNextPage: false },
  };
}

export async function fetchRelationsCatalog(
  env: Env,
  id: number,
): Promise<unknown[] | null> {
  const query = `query ($id: Int) {
    Media(id: $id, type: ANIME) {
      relations {
        edges {
          relationType
          node {
            id type format status episodes
            title { romaji english native userPreferred }
            coverImage { extraLarge large medium color }
          }
        }
      }
    }
  }`;
  try {
    const res = await queryAniList(env, query, { id });
    const body = JSON.parse(res.body) as {
      data?: { Media?: { relations?: { edges?: unknown[] } } };
    };
    return body?.data?.Media?.relations?.edges || [];
  } catch {
    return null;
  }
}
