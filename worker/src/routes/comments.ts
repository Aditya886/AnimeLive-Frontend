import { errorResponse, jsonResponse, readJsonBody } from '../lib/http';
import {
  parseContentRangeTotal,
  supabaseAnonRequest,
  supabaseUserRequest,
} from '../services/supabase';
import type { Env, RequestContext } from '../types/env';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface CommentRow {
  id: string;
  anime_id: string;
  user_id: string;
  parent_id: string | null;
  content: string;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
}

interface ProfileSummary {
  username: string;
  display_name: string | null;
  avatar_url: string | null;
}

function parsePagination(url: URL): { page: number; limit: number; offset: number } {
  const rawPage = Number(url.searchParams.get('page') || 1);
  const rawLimit = Number(url.searchParams.get('limit') || 20);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const limit =
    Number.isFinite(rawLimit) && rawLimit >= 1
      ? Math.min(50, Math.floor(rawLimit))
      : 20;
  return { page, limit, offset: (page - 1) * limit };
}

function validateContent(raw: unknown): { trimmed?: string; error?: string } {
  const text = typeof raw === 'string' ? raw.trim() : '';
  if (!text) return { error: 'comment content is required' };
  if ([...text].length > 2000) {
    return { error: 'comment must be 2000 characters or fewer' };
  }
  return { trimmed: text };
}

async function fetchProfilesMap(
  env: Env,
  userIds: string[],
): Promise<Map<string, ProfileSummary>> {
  const map = new Map<string, ProfileSummary>();
  if (userIds.length === 0) return map;
  const unique = Array.from(new Set(userIds));
  const inClause = unique.map((u) => encodeURIComponent(u)).join(',');
  try {
    const res = await supabaseAnonRequest(
      env,
      'GET',
      `/rest/v1/profiles?select=id,username,display_name,avatar_url&id=in.(${inClause})`,
    );
    if (!res.ok) return map;
    const rows = (await res.json()) as Array<{
      id: string;
      username?: string;
      display_name?: string | null;
      avatar_url?: string | null;
    }>;
    for (const r of rows) {
      map.set(r.id, {
        username: r.username || 'User',
        display_name: r.display_name ?? null,
        avatar_url: r.avatar_url ?? null,
      });
    }
  } catch {
    // non-fatal
  }
  return map;
}

async function fetchReplyCounts(
  env: Env,
  commentIds: string[],
): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  if (commentIds.length === 0) return counts;
  const inClause = commentIds.map((c) => encodeURIComponent(c)).join(',');
  try {
    const res = await supabaseAnonRequest(
      env,
      'GET',
      `/rest/v1/anime_comments?select=parent_id&parent_id=in.(${inClause})`,
    );
    if (!res.ok) return counts;
    const rows = (await res.json()) as Array<{ parent_id: string | null }>;
    for (const r of rows) {
      if (r.parent_id) counts.set(r.parent_id, (counts.get(r.parent_id) || 0) + 1);
    }
  } catch {
    // non-fatal
  }
  return counts;
}

async function enrichComments(
  env: Env,
  rows: CommentRow[],
  includeReplyCount: boolean,
) {
  const profiles = await fetchProfilesMap(
    env,
    rows.map((r) => r.user_id),
  );
  const replyCounts = includeReplyCount
    ? await fetchReplyCounts(
        env,
        rows.map((r) => r.id),
      )
    : new Map<string, number>();

  return rows.map((r) => {
    const prof = profiles.get(r.user_id) || {
      username: 'User',
      display_name: null,
      avatar_url: null,
    };
    return {
      id: r.id,
      anime_id: r.anime_id,
      user_id: r.user_id,
      parent_id: r.parent_id,
      content: r.is_deleted ? '' : r.content,
      is_deleted: r.is_deleted,
      created_at: r.created_at,
      updated_at: r.updated_at,
      author: prof,
      reply_count: replyCounts.get(r.id) || 0,
    };
  });
}

export async function handleGetAnimeComments(rc: RequestContext): Promise<Response> {
  const animeId = (rc.params.animeId || '').trim();
  if (!animeId || animeId.length > 64) {
    return errorResponse('invalid anime id', 400);
  }
  const { page, limit, offset } = parsePagination(rc.url);
  const order =
    rc.url.searchParams.get('sort')?.toLowerCase() === 'oldest'
      ? 'created_at.asc'
      : 'created_at.desc';

  let parentFilter = 'parent_id=is.null';
  const parentId = (rc.url.searchParams.get('parent_id') || '').trim();
  if (parentId) {
    if (!UUID_RE.test(parentId)) {
      return errorResponse('invalid parent_id', 400);
    }
    parentFilter = `parent_id=eq.${encodeURIComponent(parentId)}`;
  }

  const path =
    `/rest/v1/anime_comments?select=id,anime_id,user_id,parent_id,content,is_deleted,created_at,updated_at` +
    `&anime_id=eq.${encodeURIComponent(animeId)}` +
    `&${parentFilter}&order=${order}&limit=${limit}&offset=${offset}`;

  try {
    const res = await supabaseAnonRequest(rc.env, 'GET', path, undefined, {
      Prefer: 'count=exact',
    });
    if (res.status !== 200 && res.status !== 206) {
      return errorResponse('failed to load comments', 502);
    }
    const rows = (await res.json()) as CommentRow[];
    let totalCount = parseContentRangeTotal(res.headers.get('Content-Range'));
    if (totalCount === 0 && rows.length > 0) totalCount = offset + rows.length;
    const items = await enrichComments(rc.env, rows, true);
    return jsonResponse({
      comments: items,
      total_count: totalCount,
      has_more: offset + items.length < totalCount,
      page,
    });
  } catch {
    return errorResponse('failed to load comments', 502);
  }
}

export async function handleGetCommentReplies(rc: RequestContext): Promise<Response> {
  const commentId = (rc.params.commentId || '').trim();
  if (!UUID_RE.test(commentId)) {
    return errorResponse('invalid comment id', 400);
  }
  const { page, limit, offset } = parsePagination(rc.url);
  const path =
    `/rest/v1/anime_comments?select=id,anime_id,user_id,parent_id,content,is_deleted,created_at,updated_at` +
    `&parent_id=eq.${encodeURIComponent(commentId)}&order=created_at.asc&limit=${limit}&offset=${offset}`;

  try {
    const res = await supabaseAnonRequest(rc.env, 'GET', path, undefined, {
      Prefer: 'count=exact',
    });
    if (res.status !== 200 && res.status !== 206) {
      return errorResponse('failed to load replies', 502);
    }
    const rows = (await res.json()) as CommentRow[];
    let totalCount = parseContentRangeTotal(res.headers.get('Content-Range'));
    if (totalCount === 0 && rows.length > 0) totalCount = offset + rows.length;
    const items = await enrichComments(rc.env, rows, false);
    return jsonResponse({
      replies: items,
      total_count: totalCount,
      has_more: offset + items.length < totalCount,
      page,
    });
  } catch {
    return errorResponse('failed to load replies', 502);
  }
}

export async function handleCreateAnimeComment(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const animeId = (rc.params.animeId || '').trim();
  if (!animeId || animeId.length > 64) {
    return errorResponse('invalid anime id', 400);
  }

  const parsed = await readJsonBody<{ content?: string; parent_id?: string | null }>(
    rc.req,
    16 * 1024,
  );
  if (!parsed.ok) return parsed.response;

  const { trimmed, error } = validateContent(parsed.data.content);
  if (error || !trimmed) return errorResponse(error || 'invalid comment', 400);

  let parentId: string | null = null;
  if (parsed.data.parent_id && parsed.data.parent_id.trim()) {
    const pid = parsed.data.parent_id.trim();
    if (!UUID_RE.test(pid)) return errorResponse('invalid parent_id', 400);
    const parentRes = await supabaseAnonRequest(
      rc.env,
      'GET',
      `/rest/v1/anime_comments?select=id,anime_id&id=eq.${encodeURIComponent(pid)}&limit=1`,
    );
    if (!parentRes.ok) return errorResponse('failed to verify parent comment', 502);
    const parents = (await parentRes.json()) as Array<{ id: string; anime_id: string }>;
    if (parents.length === 0) return errorResponse('parent comment not found', 404);
    if (parents[0].anime_id !== animeId) {
      return errorResponse('parent comment belongs to a different anime', 400);
    }
    parentId = pid;
  }

  const payload: Record<string, unknown> = {
    anime_id: animeId,
    user_id: userId,
    content: trimmed,
    is_deleted: false,
  };
  if (parentId) payload.parent_id = parentId;

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'POST',
    '/rest/v1/anime_comments',
    JSON.stringify(payload),
    { Prefer: 'return=representation' },
  );
  if (res.status !== 201 && res.status !== 200) {
    return errorResponse('failed to post comment', 502);
  }
  const rows = (await res.json()) as CommentRow[];
  const enriched = await enrichComments(rc.env, rows, false);
  return jsonResponse({ comment: enriched[0] }, 201);
}

export async function handleUpdateAnimeComment(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const commentId = (rc.params.commentId || '').trim();
  if (!UUID_RE.test(commentId)) return errorResponse('invalid comment id', 400);

  const parsed = await readJsonBody<{ content?: string }>(rc.req, 16 * 1024);
  if (!parsed.ok) return parsed.response;

  const { trimmed, error } = validateContent(parsed.data.content);
  if (error || !trimmed) return errorResponse(error || 'invalid comment', 400);

  const existingRes = await supabaseAnonRequest(
    rc.env,
    'GET',
    `/rest/v1/anime_comments?select=id,user_id,is_deleted&id=eq.${encodeURIComponent(commentId)}&limit=1`,
  );
  if (!existingRes.ok) return errorResponse('failed to load comment', 502);
  const existing = (await existingRes.json()) as Array<{
    id: string;
    user_id: string;
    is_deleted: boolean;
  }>;
  if (existing.length === 0) return errorResponse('comment not found', 404);
  if (existing[0].user_id !== userId) return errorResponse('forbidden', 403);
  if (existing[0].is_deleted) {
    return errorResponse('cannot edit deleted comment', 400);
  }

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'PATCH',
    `/rest/v1/anime_comments?id=eq.${encodeURIComponent(commentId)}&user_id=eq.${encodeURIComponent(userId)}`,
    JSON.stringify({ content: trimmed, updated_at: new Date().toISOString() }),
    { Prefer: 'return=representation' },
  );
  if (!res.ok) return errorResponse('failed to update comment', 502);
  const rows = (await res.json()) as CommentRow[];
  const enriched = await enrichComments(rc.env, rows, false);
  return jsonResponse({ comment: enriched[0] });
}

export async function handleDeleteAnimeComment(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const commentId = (rc.params.commentId || '').trim();
  if (!UUID_RE.test(commentId)) return errorResponse('invalid comment id', 400);

  const existingRes = await supabaseAnonRequest(
    rc.env,
    'GET',
    `/rest/v1/anime_comments?select=id,user_id&id=eq.${encodeURIComponent(commentId)}&limit=1`,
  );
  if (!existingRes.ok) return errorResponse('failed to load comment', 502);
  const existing = (await existingRes.json()) as Array<{ id: string; user_id: string }>;
  if (existing.length === 0) return errorResponse('comment not found', 404);
  if (existing[0].user_id !== userId) return errorResponse('forbidden', 403);

  const res = await supabaseUserRequest(
    rc.env,
    token,
    'PATCH',
    `/rest/v1/anime_comments?id=eq.${encodeURIComponent(commentId)}&user_id=eq.${encodeURIComponent(userId)}`,
    JSON.stringify({
      is_deleted: true,
      content: '',
      updated_at: new Date().toISOString(),
    }),
    { Prefer: 'return=minimal' },
  );
  if (res.status !== 204 && res.status !== 200) {
    return errorResponse('failed to delete comment', 502);
  }
  return jsonResponse({ status: 'deleted' });
}
