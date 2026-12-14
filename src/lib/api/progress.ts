import { apiRequest } from './client';

export interface AnimeProgressPayload {
  episode: number;
  position_sec: number;
  completed: boolean;
}

export interface ContinueWatchingApiItem {
  animeId: number;
  episode: number;
  position_sec: number;
  completed?: boolean;
  updated_at?: string;
  title?: string;
  image?: string;
  duration_sec?: number;
}

const lastSentByKey = new Map<string, number>();
const PROGRESS_THROTTLE_MS = 15_000;

export async function saveAnimeProgress(
  animeId: string | number,
  payload: AnimeProgressPayload,
): Promise<void> {
  const id = encodeURIComponent(String(animeId));
  await apiRequest(`/api/v1/anime/${id}/progress`, {
    method: 'POST',
    body: {
      episode: Math.max(1, Math.floor(payload.episode)),
      position_sec: Math.max(0, Math.floor(payload.position_sec)),
      completed: Boolean(payload.completed),
    },
  });
}

/**
 * Throttled playback progress reporter for video timeupdate events.
 * Always sends immediately when `force` or `completed` is true.
 */
export async function reportPlaybackProgress(
  animeId: string | number,
  payload: AnimeProgressPayload,
  force = false,
): Promise<boolean> {
  const key = `${animeId}:${payload.episode}`;
  const now = Date.now();
  if (
    !force &&
    !payload.completed &&
    now - (lastSentByKey.get(key) ?? 0) < PROGRESS_THROTTLE_MS
  ) {
    return false;
  }
  lastSentByKey.set(key, now);
  await saveAnimeProgress(animeId, payload);
  return true;
}

export async function fetchContinueWatching(
  signal?: AbortSignal,
): Promise<ContinueWatchingApiItem[]> {
  const data = await apiRequest<
    | ContinueWatchingApiItem[]
    | { items?: ContinueWatchingApiItem[]; data?: ContinueWatchingApiItem[] }
  >('/api/v1/continue-watching', { method: 'GET', signal });

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}
