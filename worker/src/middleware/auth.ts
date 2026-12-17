import { errorResponse } from '../lib/http';
import { verifySupabaseJwt } from '../lib/jwt';
import type { Handler } from '../lib/router';
import type { RequestContext } from '../types/env';

export function withAuth(next: Handler): Handler {
  return async (rc: RequestContext) => {
    const authHeader = rc.req.headers.get('Authorization') || '';
    if (!authHeader) {
      return errorResponse('missing authorization header', 401);
    }
    const spaceIdx = authHeader.indexOf(' ');
    if (spaceIdx <= 0 || authHeader.slice(0, spaceIdx).toLowerCase() !== 'bearer') {
      return errorResponse('invalid authorization header format', 401);
    }
    const rawToken = authHeader.slice(spaceIdx + 1).trim();
    if (!rawToken) {
      return errorResponse('invalid authorization header format', 401);
    }
    try {
      const userId = await verifySupabaseJwt(rawToken, rc.env);
      rc.auth = { userId, rawToken };
      return next(rc);
    } catch {
      return errorResponse('unauthorized', 401);
    }
  };
}

export function withAdmin(next: Handler): Handler {
  return withAuth(async (rc: RequestContext) => {
    const baseUrl = (rc.env.SUPABASE_URL || '').replace(/\/+$/, '');
    const anonKey = rc.env.SUPABASE_ANON_KEY || '';
    if (!baseUrl || !anonKey || !rc.auth?.rawToken) {
      return errorResponse('internal server error', 500);
    }
    try {
      const res = await fetch(`${baseUrl}/rest/v1/rpc/is_admin`, {
        method: 'POST',
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${rc.auth.rawToken}`,
          'Content-Type': 'application/json',
        },
      });
      if (!res.ok) {
        return errorResponse('forbidden', 403);
      }
      const isAdmin = (await res.json()) as unknown;
      if (isAdmin !== true) {
        return errorResponse('forbidden', 403);
      }
      return next(rc);
    } catch {
      return errorResponse('internal server error', 500);
    }
  });
}
