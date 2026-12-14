import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const getSessionMock = vi.fn();
const refreshSessionMock = vi.fn();

vi.mock('../supabase', () => ({
  isSupabaseConfigured: true,
  supabase: {
    auth: {
      getSession: () => getSessionMock(),
      refreshSession: () => refreshSessionMock(),
    },
  },
}));

vi.mock('../apiBase', () => ({
  API_BASE: 'https://api.animelive.cc',
  PLAYBACK_BASE: 'https://api.animelive.cc',
}));

import { ApiError, apiRequest } from '../api/client';
import { addFavorite, listFavorites, removeFavorite } from '../api/favorites';
import { reportPlaybackProgress } from '../api/progress';
import { updateMyProfile } from '../api/profile';
import { markAllBackendNotificationsRead } from '../api/notifications';

describe('centralized API client', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    getSessionMock.mockReset();
    refreshSessionMock.mockReset();
    fetchMock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('throws 401 ApiError when requireAuth is true and no session exists', async () => {
    getSessionMock.mockResolvedValue({ data: { session: null } });

    await expect(apiRequest('/api/v1/favorites')).rejects.toMatchObject({
      name: 'ApiError',
      status: 401,
      isAuthError: true,
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('attaches Supabase Bearer token and parses JSON', async () => {
    getSessionMock.mockResolvedValue({
      data: { session: { access_token: 'tok-123' } },
    });
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify([{ mediaId: 21, mediaType: 'anime' }]), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const rows = await listFavorites();
    expect(rows).toEqual([{ mediaId: 21, mediaType: 'anime' }]);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.animelive.cc/api/v1/favorites',
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          Authorization: 'Bearer tok-123',
        }),
      }),
    );
  });

  it('refreshes session once on 401 and retries with new token', async () => {
    getSessionMock.mockResolvedValue({
      data: { session: { access_token: 'old-tok' } },
    });
    refreshSessionMock.mockResolvedValue({
      data: { session: { access_token: 'new-tok' } },
      error: null,
    });
    fetchMock
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ error: 'expired' }), { status: 401 }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 204 }));

    await removeFavorite(42);
    expect(refreshSessionMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1]?.[1]?.headers).toMatchObject({
      Authorization: 'Bearer new-tok',
    });
  });

  it('throws ApiError on 403 instead of returning empty success', async () => {
    getSessionMock.mockResolvedValue({
      data: { session: { access_token: 'tok-123' } },
    });
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ error: 'forbidden' }), { status: 403 }),
    );

    await expect(addFavorite(10, 'anime')).rejects.toBeInstanceOf(ApiError);
  });

  it('throttles playback progress and forces on completed', async () => {
    getSessionMock.mockResolvedValue({
      data: { session: { access_token: 'tok-123' } },
    });
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    const first = await reportPlaybackProgress(100, {
      episode: 1,
      position_sec: 45,
      completed: false,
    });
    const second = await reportPlaybackProgress(100, {
      episode: 1,
      position_sec: 50,
      completed: false,
    });
    const forced = await reportPlaybackProgress(100, {
      episode: 1,
      position_sec: 1400,
      completed: true,
    });

    expect(first).toBe(true);
    expect(second).toBe(false);
    expect(forced).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('strips undefined fields on profile update and calls read-all endpoint', async () => {
    getSessionMock.mockResolvedValue({
      data: { session: { access_token: 'tok-123' } },
    });
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ username: 'aditya' }), { status: 200 }),
    );

    await updateMyProfile({ username: 'aditya', bio: undefined });
    expect(fetchMock.mock.calls[0]?.[1]?.body).toBe(
      JSON.stringify({ username: 'aditya' }),
    );

    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));
    await markAllBackendNotificationsRead();
    expect(fetchMock.mock.calls[1]?.[0]).toBe(
      'https://api.animelive.cc/api/v1/notifications/read-all',
    );
  });
});
