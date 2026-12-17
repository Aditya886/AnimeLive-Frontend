import { errorResponse, jsonResponse, parsePositiveInt, readJsonBody } from '../lib/http';
import { supabaseUserRequest } from '../services/supabase';
import type { RequestContext } from '../types/env';

export async function handleSaveAnimeProgress(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const animeId = parsePositiveInt(rc.params.id);
  if (!animeId) return errorResponse('invalid anime id', 400);

  const parsed = await readJsonBody<{
    episode?: number;
    position_sec?: number;
    completed?: boolean;
  }>(rc.req, 16 * 1024);
  if (!parsed.ok) return parsed.response;

  const payload = [
    {
      user_id: userId,
      anime_id: animeId,
      episode: Number(parsed.data.episode || 0),
      position_sec: Number(parsed.data.position_sec || 0),
      completed: Boolean(parsed.data.completed),
      updated_at: 'now()',
    },
  ];
  const res = await supabaseUserRequest(
    rc.env,
    token,
    'POST',
    '/rest/v1/anime_progress?on_conflict=user_id,anime_id',
    JSON.stringify(payload),
    { Prefer: 'resolution=merge-duplicates,return=minimal' },
  );
  if (res.status !== 201 && res.status !== 200) {
    return errorResponse('failed to save progress', 502);
  }
  return jsonResponse({ status: 'saved' });
}

export async function handleGetContinueWatching(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return jsonResponse([]);

  try {
    const res = await supabaseUserRequest(
      rc.env,
      token,
      'GET',
      `/rest/v1/watch_history?select=anime_id,anime_title,anime_image,episode_number,progress,duration,timestamp&user_id=eq.${encodeURIComponent(userId)}&order=timestamp.desc&limit=30`,
    );
    if (!res.ok) return jsonResponse([]);
    const history = (await res.json()) as Array<{
      anime_id: number;
      anime_title: string;
      anime_image: string;
      episode_number: number;
      progress: number;
      duration: number;
      timestamp: number;
    }>;
    return jsonResponse(
      history.map((e) => ({
        animeId: e.anime_id,
        title: e.anime_title,
        image: e.anime_image,
        episode: e.episode_number,
        time: e.progress,
        duration: e.duration,
        timestamp: e.timestamp,
      })),
    );
  } catch {
    return jsonResponse([]);
  }
}

export async function handleGetProfile(rc: RequestContext): Promise<Response> {
  const token = rc.auth?.rawToken;
  if (!token) return errorResponse('unauthorized', 401);
  const username = rc.params.username || '';
  if (!username) return errorResponse('username required', 400);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'GET',
    `/rest/v1/profiles?select=username,display_name,avatar_url,bio,location,socials,created_at&username=eq.${encodeURIComponent(username)}&limit=1`,
  );
  if (!res.ok) return errorResponse('profile not found', 404);
  const profiles = (await res.json()) as unknown[];
  if (profiles.length === 0) return errorResponse('profile not found', 404);
  return jsonResponse(profiles[0]);
}

export async function handleUpdateProfile(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const parsed = await readJsonBody<Record<string, unknown>>(rc.req, 64 * 1024);
  if (!parsed.ok) return parsed.response;

  const allowed = new Set([
    'username',
    'display_name',
    'avatar_url',
    'bio',
    'location',
    'socials',
  ]);
  const filtered: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(parsed.data)) {
    if (allowed.has(k)) filtered[k] = v;
  }
  if (Object.keys(filtered).length === 0) {
    return errorResponse('no fields to update', 400);
  }
  filtered.updated_at = 'now()';

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'PATCH',
    `/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}`,
    JSON.stringify(filtered),
  );
  if (res.status !== 200 && res.status !== 204) {
    return errorResponse('failed to update profile', 502);
  }
  return jsonResponse({ status: 'updated' });
}

export async function handleAddFavorite(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const parsed = await readJsonBody<{ mediaId?: number; mediaType?: string }>(
    rc.req,
    4096,
  );
  if (!parsed.ok) return parsed.response;

  const mediaId = Number(parsed.data.mediaId || 0);
  if (!Number.isInteger(mediaId) || mediaId <= 0) {
    return errorResponse('valid mediaId required', 400);
  }
  const mediaType = parsed.data.mediaType || 'anime';
  if (mediaType !== 'anime' && mediaType !== 'manga') {
    return errorResponse('mediaType must be anime or manga', 400);
  }

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'POST',
    '/rest/v1/favorites?on_conflict=user_id,media_id,media_type',
    JSON.stringify([{ user_id: userId, media_id: mediaId, media_type: mediaType }]),
    { Prefer: 'resolution=merge-duplicates,return=minimal' },
  );
  if (res.status !== 201 && res.status !== 200) {
    return errorResponse('failed to add favorite', 502);
  }
  return jsonResponse({ status: 'added' });
}

export async function handleRemoveFavorite(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const mediaId = parsePositiveInt(rc.params.mediaId);
  if (!mediaId) return errorResponse('invalid media id', 400);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'DELETE',
    `/rest/v1/favorites?user_id=eq.${encodeURIComponent(userId)}&media_id=eq.${mediaId}`,
    undefined,
    { Prefer: 'return=minimal' },
  );
  if (res.status !== 200 && res.status !== 204) {
    return errorResponse('failed to remove favorite', 502);
  }
  return jsonResponse({ status: 'removed' });
}

export async function handleListFavorites(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'GET',
    `/rest/v1/favorites?select=media_id,media_type,added_at&user_id=eq.${encodeURIComponent(userId)}&order=added_at.desc&limit=200`,
  );
  if (!res.ok) return errorResponse('failed to fetch favorites', 502);
  const favorites = (await res.json()) as unknown[];
  return jsonResponse({ favorites });
}

export async function handleClientLog(rc: RequestContext): Promise<Response> {
  await readJsonBody(rc.req, 16 * 1024);
  return jsonResponse({ status: 'received' });
}

export async function handleGetSetting(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const key = rc.params.key || '';
  if (!key) return errorResponse('key required', 400);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'GET',
    `/rest/v1/user_settings?select=value&user_id=eq.${encodeURIComponent(userId)}&key=eq.${encodeURIComponent(key)}&limit=1`,
  );
  if (!res.ok) return jsonResponse({ key, value: '' });
  const rows = (await res.json()) as Array<{ value?: unknown }>;
  if (rows.length === 0) return jsonResponse({ key, value: '' });
  return jsonResponse({ key, value: rows[0].value });
}

export async function handleUpdateSetting(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const key = rc.params.key || '';
  if (!key) return errorResponse('key required', 400);

  const parsed = await readJsonBody<{ value?: unknown }>(rc.req, 16 * 1024);
  if (!parsed.ok) return parsed.response;

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'POST',
    '/rest/v1/user_settings?on_conflict=user_id,key',
    JSON.stringify([
      {
        user_id: userId,
        key,
        value: parsed.data.value ?? null,
        updated_at: 'now()',
      },
    ]),
    { Prefer: 'resolution=merge-duplicates,return=minimal' },
  );
  if (res.status !== 201 && res.status !== 200) {
    return errorResponse('failed to save setting', 502);
  }
  return jsonResponse({ status: 'updated' });
}

export async function handleGetNotifications(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  try {
    const res = await supabaseUserRequest(
      rc.env,
      token,
      'GET',
      `/rest/v1/notifications?select=id,type,message,anime_id,read,created_at&user_id=eq.${encodeURIComponent(userId)}&order=created_at.desc&limit=50`,
    );
    if (!res.ok) return jsonResponse([]);
    const notifications = (await res.json()) as unknown[];
    return jsonResponse(notifications);
  } catch {
    return jsonResponse([]);
  }
}

export async function handleMarkNotificationRead(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const notifId = rc.params.id || '';
  if (!notifId) return errorResponse('notification id required', 400);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'PATCH',
    `/rest/v1/notifications?id=eq.${encodeURIComponent(notifId)}&user_id=eq.${encodeURIComponent(userId)}`,
    JSON.stringify({ read: true }),
  );
  if (res.status !== 200 && res.status !== 204) {
    return errorResponse('failed to update notification', 502);
  }
  return jsonResponse({ status: 'marked' });
}

export async function handleMarkAllNotificationsRead(
  rc: RequestContext,
): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'PATCH',
    `/rest/v1/notifications?user_id=eq.${encodeURIComponent(userId)}&read=eq.false`,
    JSON.stringify({ read: true }),
  );
  if (res.status !== 200 && res.status !== 204) {
    return errorResponse('failed to update notifications', 502);
  }
  return jsonResponse({ status: 'all marked' });
}

export async function handleSaveEpisodeRating(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const animeId = parsePositiveInt(rc.params.animeId);
  if (!animeId) return errorResponse('invalid anime id', 400);
  const episode = parsePositiveInt(rc.params.episode);
  if (!episode) return errorResponse('invalid episode number', 400);

  const parsed = await readJsonBody<{ score?: number }>(rc.req, 4096);
  if (!parsed.ok) return parsed.response;

  const score = Number(parsed.data.score);
  if (!Number.isInteger(score) || score < 1 || score > 10) {
    return errorResponse('score must be between 1 and 10', 400);
  }

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'POST',
    '/rest/v1/episode_ratings?on_conflict=user_id,anime_id,episode_number',
    JSON.stringify([
      {
        user_id: userId,
        anime_id: animeId,
        episode_number: episode,
        score,
        created_at: new Date().toISOString(),
      },
    ]),
    { Prefer: 'resolution=merge-duplicates,return=minimal' },
  );
  if (res.status !== 201 && res.status !== 200) {
    return errorResponse('failed to save rating', 502);
  }
  return jsonResponse({
    status: 'saved',
    anime_id: animeId,
    episode,
    score,
  });
}

export async function handleGetEpisodeRatings(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const animeId = parsePositiveInt(rc.params.animeId);
  if (!animeId) return errorResponse('invalid anime id', 400);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'GET',
    `/rest/v1/episode_ratings?select=episode_number,score&user_id=eq.${encodeURIComponent(userId)}&anime_id=eq.${animeId}&order=episode_number.asc`,
  );
  if (!res.ok) return errorResponse('failed to fetch ratings', 502);
  const ratings = (await res.json()) as unknown[];
  return jsonResponse({ ratings });
}
