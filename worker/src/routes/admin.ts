import { errorResponse, jsonResponse } from '../lib/http';
import { supabaseUserRequest } from '../services/supabase';
import type { RequestContext } from '../types/env';

export async function handleAdminStats(rc: RequestContext): Promise<Response> {
  const token = rc.auth?.rawToken;
  if (!token) return errorResponse('unauthorized', 401);

  try {
    const res = await supabaseUserRequest(
      rc.env,
      token,
      'POST',
      '/rest/v1/rpc/admin_stats',
    );
    if (!res.ok) return errorResponse('insufficient privileges', 403);
    const data = (await res.json()) as unknown;
    return jsonResponse(data);
  } catch {
    return errorResponse('failed to load admin stats', 500);
  }
}

export function handleMetrics(): Response {
  return jsonResponse({
    runtime: 'cloudflare-worker',
    note: 'edge worker metrics are available in Cloudflare Dashboard',
  });
}
