import { errorResponse } from './lib/http';
import { Router } from './lib/router';
import { withAdmin, withAuth } from './middleware/auth';
import { applyCorsHeaders, handlePreflight } from './middleware/cors';
import { applySecurityHeaders } from './middleware/security';
import {
  handleAddFavorite,
  handleClientLog,
  handleGetContinueWatching,
  handleGetEpisodeRatings,
  handleGetNotifications,
  handleGetProfile,
  handleGetSetting,
  handleListFavorites,
  handleMarkAllNotificationsRead,
  handleMarkNotificationRead,
  handleRemoveFavorite,
  handleSaveAnimeProgress,
  handleSaveEpisodeRating,
  handleUpdateProfile,
  handleUpdateSetting,
} from './routes/account';
import { handleAdminStats, handleMetrics } from './routes/admin';
import {
  handleAniListProxy,
  handleGetAnime,
  handleGetAnimeLogo,
  handleGetAnimeTrack,
  handleGetEpisodes,
  handleGetRelations,
  handleGetSimilar,
} from './routes/catalog';
import {
  handleCreateAnimeComment,
  handleDeleteAnimeComment,
  handleGetAnimeComments,
  handleGetCommentReplies,
  handleUpdateAnimeComment,
} from './routes/comments';
import { handleHealth, handleRootHealth, handleVersion } from './routes/health';
import {
  handleDownloadDisabled,
  handleGetServers,
  handlePlaybackToken,
  handleProviderHealth,
  handleProxyDisabled,
  handleStream,
} from './routes/streams';
import {
  handleImportExportNotImplemented,
  handleImportStatus,
  handleSyncDisconnect,
  handleSyncNotConfigured,
  handleSyncStatus,
} from './routes/sync';
import type { Env, WorkerExecutionContext } from './types/env';

export function buildRouter(): Router {
  const r = new Router();

  // Public routes
  r.get('/api/v1/health', handleHealth);
  r.get('/health', handleRootHealth);
  r.get('/api/v1/version', handleVersion);

  r.get('/api/v1/anime/{id}', handleGetAnime);
  r.get('/api/v1/anime/{id}/episodes', handleGetEpisodes);
  r.get('/api/v1/anime/{id}/track', handleGetAnimeTrack);
  r.get('/api/v1/anime/{id}/logo', handleGetAnimeLogo);
  r.get('/api/v1/anime/{id}/similar', handleGetSimilar);
  r.get('/api/v1/anime/{id}/relations', handleGetRelations);
  r.post('/api/v1/anilist', handleAniListProxy);

  r.get('/api/v1/anime/{animeId}/comments', handleGetAnimeComments);
  r.get('/api/v1/comments/{commentId}/replies', handleGetCommentReplies);

  r.get('/api/v1/servers', handleGetServers);
  r.get('/api/v1/providers/health', handleProviderHealth);
  r.post('/api/v1/stream', handleStream);
  r.post('/api/v1/playback-token', withAuth(handlePlaybackToken));
  r.get('/api/v1/proxy', handleProxyDisabled);
  r.head('/api/v1/proxy', handleProxyDisabled);
  r.get('/api/v1/download', handleDownloadDisabled);
  r.get('/ani/v1/epsrc', handleProxyDisabled);

  // Authenticated routes
  r.post('/api/v1/anime/{id}/progress', withAuth(handleSaveAnimeProgress));
  r.post('/api/v1/anime/{animeId}/comments', withAuth(handleCreateAnimeComment));
  r.patch('/api/v1/comments/{commentId}', withAuth(handleUpdateAnimeComment));
  r.delete('/api/v1/comments/{commentId}', withAuth(handleDeleteAnimeComment));
  r.post(
    '/api/v1/anime/{animeId}/episode/{episode}/rating',
    withAuth(handleSaveEpisodeRating),
  );
  r.get('/api/v1/anime/{animeId}/ratings', withAuth(handleGetEpisodeRatings));
  r.get('/api/v1/continue-watching', withAuth(handleGetContinueWatching));

  r.post('/api/v1/import/mal', withAuth(handleImportExportNotImplemented));
  r.post('/api/v1/import/anilist', withAuth(handleImportExportNotImplemented));
  r.get('/api/v1/import/{jobId}', withAuth(handleImportStatus));
  r.post('/api/v1/export/mal', withAuth(handleImportExportNotImplemented));
  r.post('/api/v1/export/anilist', withAuth(handleImportExportNotImplemented));

  r.get('/api/v1/profile/{username}', withAuth(handleGetProfile));
  r.put('/api/v1/profile', withAuth(handleUpdateProfile));
  r.post('/api/v1/favorites', withAuth(handleAddFavorite));
  r.delete('/api/v1/favorites/{mediaId}', withAuth(handleRemoveFavorite));
  r.get('/api/v1/favorites', withAuth(handleListFavorites));
  r.post('/api/v1/logs', withAuth(handleClientLog));
  r.get('/api/v1/settings/{key}', withAuth(handleGetSetting));
  r.put('/api/v1/settings/{key}', withAuth(handleUpdateSetting));
  r.get('/api/v1/notifications', withAuth(handleGetNotifications));
  r.put('/api/v1/notifications/{id}/read', withAuth(handleMarkNotificationRead));
  r.put(
    '/api/v1/notifications/read-all',
    withAuth(handleMarkAllNotificationsRead),
  );

  // Sync routes
  r.get('/api/v1/sync', withAuth(handleSyncStatus));
  r.get('/api/v1/sync/{provider}/authorize', withAuth(handleSyncNotConfigured));
  r.post('/api/v1/sync/callback', withAuth(handleSyncNotConfigured));
  r.post('/api/v1/sync/{provider}/callback', withAuth(handleSyncNotConfigured));
  r.delete('/api/v1/sync/{provider}', withAuth(handleSyncDisconnect));
  r.post('/api/v1/sync/update', withAuth(handleSyncNotConfigured));
  r.put('/api/v1/sync/score', withAuth(handleSyncNotConfigured));

  // Admin routes
  r.get('/api/v1/admin/stats', withAdmin(handleAdminStats));
  r.get('/api/v1/metrics', withAdmin(handleMetrics));

  return r;
}

const router = buildRouter();

function checkInternalToken(req: Request, url: URL, env: Env): boolean {
  const enforce = String(env.INTERNAL_ENFORCE || '').toLowerCase();
  const token = (env.INTERNAL_TOKEN || '').trim();
  if (!token || (enforce !== '1' && enforce !== 'true')) return true;
  if (url.pathname === '/health' || url.pathname.startsWith('/api/v1/health')) {
    return true;
  }
  const hdr = req.headers.get('X-Internal-Token') || req.headers.get('X-Animelive-Internal');
  if (hdr && hdr === token) return true;
  const origin = (req.headers.get('Origin') || req.headers.get('Referer') || '').toLowerCase();
  const allowedOrigins = (env.TRUSTED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return allowedOrigins.some((o) => origin.includes(o));
}

export default {
  async fetch(req: Request, env: Env, ctx: WorkerExecutionContext): Promise<Response> {
    if (req.method === 'OPTIONS') {
      const preflight = handlePreflight(req, env);
      applySecurityHeaders(preflight.headers);
      return preflight;
    }

    const url = new URL(req.url);
    let res: Response;

    if (!checkInternalToken(req, url, env)) {
      res = errorResponse('unauthorized client', 403);
    } else {
      const matched = router.match(req.method, url.pathname);
      if (!matched) {
        res = errorResponse('not found', 404);
      } else {
        try {
          res = await matched.handler({
            req,
            url,
            env,
            ctx,
            params: matched.params,
          });
        } catch {
          res = errorResponse('internal server error', 500);
        }
      }
    }

    const finalHeaders = new Headers(res.headers);
    applySecurityHeaders(finalHeaders);
    applyCorsHeaders(finalHeaders, req.headers.get('Origin'), env);

    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers: finalHeaders,
    });
  },
};
