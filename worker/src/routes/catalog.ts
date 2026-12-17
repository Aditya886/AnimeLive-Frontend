import { errorResponse, jsonResponse, parsePositiveInt, readJsonBody } from '../lib/http';
import { AniListUpstreamError, queryAniList } from '../services/anilist';
import {
  fetchAnimeCatalog,
  fetchEpisodesCatalog,
  fetchRelationsCatalog,
  fetchSimilarCatalog,
} from '../services/catalog';
import type { RequestContext } from '../types/env';

const CACHE_SHORT = { 'Cache-Control': 'public, max-age=300' };

export async function handleGetAnime(rc: RequestContext): Promise<Response> {
  const id = parsePositiveInt(rc.params.id);
  if (!id) return errorResponse('invalid anime ID', 400);

  const result = await fetchAnimeCatalog(rc.env, id);
  if (!result.ok) return errorResponse(result.error, result.status);
  return jsonResponse(result.media, 200, CACHE_SHORT);
}

export async function handleGetEpisodes(rc: RequestContext): Promise<Response> {
  const id = parsePositiveInt(rc.params.id);
  if (!id) return errorResponse('invalid anime ID', 400);

  const episodes = await fetchEpisodesCatalog(rc.env, id);
  if (!episodes) return errorResponse('failed to fetch episodes', 502);
  return jsonResponse({ episodes }, 200, CACHE_SHORT);
}

export async function handleGetAnimeTrack(rc: RequestContext): Promise<Response> {
  const id = parsePositiveInt(rc.params.id);
  if (!id) return errorResponse('invalid anime ID', 400);

  try {
    const res = await fetch(`https://ani.pm/api/track/${id}`, {
      headers: { Accept: 'application/json' },
    });
    if (res.status === 404) return errorResponse('anime not found', 404);
    if (res.ok) {
      const data = (await res.json()) as { sub?: number; dub?: number };
      return jsonResponse(
        { sub: Number(data?.sub || 0), dub: Number(data?.dub || 0) },
        200,
        CACHE_SHORT,
      );
    }
  } catch {
    // fall through
  }
  return errorResponse('anime not found', 404);
}

export async function handleGetAnimeLogo(rc: RequestContext): Promise<Response> {
  const id = parsePositiveInt(rc.params.id);
  if (!id) return errorResponse('invalid anime ID', 400);
  return errorResponse('logo not found', 404);
}

export async function handleGetSimilar(rc: RequestContext): Promise<Response> {
  const id = parsePositiveInt(rc.params.id);
  if (!id) return errorResponse('invalid anime ID', 400);

  const page = parsePositiveInt(rc.url.searchParams.get('page') ?? undefined) ?? 1;
  const perPage = Math.min(
    25,
    parsePositiveInt(rc.url.searchParams.get('perPage') ?? undefined) ?? 12,
  );

  const res = await fetchSimilarCatalog(rc.env, id, page, perPage);
  if (!res) return errorResponse('failed to fetch similar anime', 502);
  return jsonResponse(res, 200, CACHE_SHORT);
}

export async function handleGetRelations(rc: RequestContext): Promise<Response> {
  const id = parsePositiveInt(rc.params.id);
  if (!id) return errorResponse('invalid anime ID', 400);

  const relations = await fetchRelationsCatalog(rc.env, id);
  if (!relations) return errorResponse('failed to fetch relations', 502);
  return jsonResponse({ relations }, 200, CACHE_SHORT);
}

export async function handleAniListProxy(rc: RequestContext): Promise<Response> {
  const parsed = await readJsonBody<{ query?: string; variables?: Record<string, unknown> }>(
    rc.req,
    1024 * 1024,
  );
  if (!parsed.ok) return parsed.response;
  if (!parsed.data.query) return errorResponse('query required', 400);

  try {
    const res = await queryAniList(rc.env, parsed.data.query, parsed.data.variables || {});
    return new Response(res.body, {
      status: res.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  } catch (err) {
    if (err instanceof AniListUpstreamError) {
      return errorResponse(err.message, err.status === 429 ? 429 : 502);
    }
    return errorResponse('anilist unavailable', 502);
  }
}
