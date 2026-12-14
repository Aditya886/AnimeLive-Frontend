import { useCallback, useEffect, useState } from 'react';
import {
  addFavorite,
  listFavorites,
  removeFavorite,
  type FavoriteItem,
} from '../lib/api/favorites';
import { subscribeToSession } from '../lib/sync';

export interface UseFavoritesResult {
  favorites: FavoriteItem[];
  loading: boolean;
  error: string | null;
  isFavorite: (mediaId: number | string) => boolean;
  toggleFavorite: (
    mediaId: number | string,
    mediaType?: 'anime' | 'manga',
  ) => Promise<boolean>;
  refresh: () => Promise<void>;
}

export function useFavorites(): UseFavoritesResult {
  const [userId, setUserId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return subscribeToSession((uid) => {
      setUserId(uid);
      if (!uid) {
        setFavorites([]);
        setError(null);
      }
    });
  }, []);

  const refresh = useCallback(async () => {
    if (!userId) {
      setFavorites([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const rows = await listFavorites();
      setFavorites(rows);
    } catch (err) {
      setError((err as Error)?.message || 'Failed to load favorites');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (userId) void refresh();
  }, [userId, refresh]);

  const isFavorite = useCallback(
    (mediaId: number | string) => {
      const idNum = Number(mediaId);
      return favorites.some((f) => Number(f.mediaId) === idNum);
    },
    [favorites],
  );

  const toggleFavorite = useCallback(
    async (
      mediaId: number | string,
      mediaType: 'anime' | 'manga' = 'anime',
    ): Promise<boolean> => {
      const idNum = Number(mediaId);
      if (!userId || !Number.isFinite(idNum) || idNum <= 0) {
        return false;
      }
      const currentlyFav = favorites.some((f) => Number(f.mediaId) === idNum);
      setError(null);

      // Optimistic update
      if (currentlyFav) {
        setFavorites((prev) => prev.filter((f) => Number(f.mediaId) !== idNum));
      } else {
        setFavorites((prev) => [...prev, { mediaId: idNum, mediaType }]);
      }

      try {
        if (currentlyFav) {
          await removeFavorite(idNum);
          return false;
        } else {
          await addFavorite(idNum, mediaType);
          return true;
        }
      } catch (err) {
        // Revert on failure
        setFavorites((prev) =>
          currentlyFav
            ? [...prev, { mediaId: idNum, mediaType }]
            : prev.filter((f) => Number(f.mediaId) !== idNum),
        );
        setError((err as Error)?.message || 'Failed to update favorite');
        throw err;
      }
    },
    [userId, favorites],
  );

  return {
    favorites,
    loading,
    error,
    isFavorite,
    toggleFavorite,
    refresh,
  };
}
