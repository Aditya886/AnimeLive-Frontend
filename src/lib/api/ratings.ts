import { apiRequest } from './client';

export interface EpisodeRatingRow {
  episode_number: number;
  score: number;
}

export async function getAnimeRatings(
  animeId: string | number,
  signal?: AbortSignal,
): Promise<Record<number, number>> {
  const data = await apiRequest<{ ratings?: EpisodeRatingRow[] }>(
    `/api/v1/anime/${encodeURIComponent(String(animeId))}/ratings`,
    { method: 'GET', signal },
  );
  const rows = Array.isArray(data?.ratings) ? data.ratings : [];
  return Object.fromEntries(
    rows.map((r) => [Number(r.episode_number), Number(r.score)]),
  );
}

export async function postEpisodeRating(
  animeId: string | number,
  episode: number,
  score: number,
): Promise<void> {
  await apiRequest(
    `/api/v1/anime/${encodeURIComponent(String(animeId))}/episode/${Math.floor(episode)}/rating`,
    {
      method: 'POST',
      body: { score },
    },
  );
}
