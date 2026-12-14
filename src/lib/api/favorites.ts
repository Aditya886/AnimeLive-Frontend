import { apiRequest } from './client';

export interface FavoriteItem {
  mediaId: number;
  mediaType: string;
  createdAt?: string;
}

export async function listFavorites(signal?: AbortSignal): Promise<FavoriteItem[]> {
  const data = await apiRequest<
    FavoriteItem[] | { favorites?: FavoriteItem[]; data?: FavoriteItem[] }
  >('/api/v1/favorites', { method: 'GET', signal });

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.favorites)) return data.favorites;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

export async function addFavorite(
  mediaId: number,
  mediaType: 'anime' | 'manga' = 'anime',
): Promise<void> {
  await apiRequest('/api/v1/favorites', {
    method: 'POST',
    body: { mediaId, mediaType },
  });
}

export async function removeFavorite(mediaId: number): Promise<void> {
  await apiRequest(`/api/v1/favorites/${encodeURIComponent(String(mediaId))}`, {
    method: 'DELETE',
  });
}
