import { errorResponse, jsonResponse } from '../lib/http';
import { supabaseUserRequest } from '../services/supabase';
import type { RequestContext } from '../types/env';

type SyncTokens = Record<
  string,
  { access_token?: string; username?: string; expires_at?: number }
>;

async function loadSyncTokens(rc: RequestContext): Promise<SyncTokens> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) throw new Error('unauthorized');
  const res = await supabaseUserRequest(
    rc.env,
    token,
    'GET',
    `/rest/v1/user_settings?select=value&user_id=eq.${encodeURIComponent(userId)}&key=eq.sync_tokens&limit=1`,
  );
  if (!res.ok) throw new Error('failed to read sync state');
  const rows = (await res.json()) as Array<{ value?: SyncTokens }>;
  return rows[0]?.value && typeof rows[0].value === 'object' ? rows[0].value : {};
}

function isConfigured(rc: RequestContext, provider: string): boolean {
  if (provider === 'mal') {
    return Boolean(rc.env.MAL_CLIENT_ID && rc.env.MAL_CLIENT_SECRET);
  }
  if (provider === 'anilist') {
    return Boolean(rc.env.ANILIST_CLIENT_ID && rc.env.ANILIST_CLIENT_SECRET);
  }
  return false;
}

export async function handleSyncStatus(rc: RequestContext): Promise<Response> {
  if (!rc.auth?.userId) return errorResponse('unauthorized', 401);
  try {
    const tokens = await loadSyncTokens(rc);
    const statusOf = (provider: string) => {
      const t = tokens[provider];
      const connected = Boolean(t?.access_token);
      return {
        configured: isConfigured(rc, provider),
        connected,
        username: connected ? t?.username || '' : '',
        expires_at: connected ? Number(t?.expires_at || 0) : 0,
      };
    };
    return jsonResponse({
      mal: statusOf('mal'),
      anilist: statusOf('anilist'),
    });
  } catch {
    return errorResponse('failed to read sync state', 502);
  }
}

export async function handleSyncDisconnect(rc: RequestContext): Promise<Response> {
  const userId = rc.auth?.userId;
  const token = rc.auth?.rawToken;
  if (!userId || !token) return errorResponse('unauthorized', 401);

  const provider = (rc.params.provider || '').toLowerCase();
  if (provider !== 'mal' && provider !== 'anilist') {
    return errorResponse('unknown sync provider', 400);
  }
  try {
    const tokens = await loadSyncTokens(rc);
    delete tokens[provider];
    const res = await supabaseUserRequest(
      rc.env,
      token,
      'POST',
      '/rest/v1/user_settings?on_conflict=user_id,key',
      JSON.stringify([
        {
          user_id: userId,
          key: 'sync_tokens',
          value: tokens,
          updated_at: 'now()',
        },
      ]),
      { Prefer: 'resolution=merge-duplicates,return=minimal' },
    );
    if (res.status !== 200 && res.status !== 201) {
      return errorResponse('failed to disconnect provider', 502);
    }
    return jsonResponse({ status: 'disconnected', provider });
  } catch {
    return errorResponse('failed to disconnect provider', 502);
  }
}

export function handleSyncNotConfigured(rc: RequestContext): Response {
  const provider = rc.params.provider || 'OAuth';
  return errorResponse(`${provider} sync is not configured on this server`, 501);
}

export function handleImportStatus(rc: RequestContext): Response {
  return jsonResponse({ jobId: rc.params.jobId || '', status: 'pending' });
}

export function handleImportExportNotImplemented(): Response {
  return errorResponse(
    'MAL/AniList bulk import/export is not enabled on the edge worker',
    501,
  );
}
