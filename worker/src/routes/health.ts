import { jsonResponse } from '../lib/http';
import type { RequestContext } from '../types/env';

const STARTED_AT = Date.now();

export function handleHealth(rc: RequestContext): Response {
  return jsonResponse({
    status: 'ok',
    uptime_seconds: Math.floor((Date.now() - STARTED_AT) / 1000),
    version: rc.env.APP_VERSION || '1.0.0-worker',
  });
}

export function handleRootHealth(rc: RequestContext): Response {
  return jsonResponse({
    status: 'ok',
    message: 'we are alive bois',
    uptime_seconds: Math.floor((Date.now() - STARTED_AT) / 1000),
    version: rc.env.APP_VERSION || '1.0.0-worker',
  });
}

export function handleVersion(rc: RequestContext): Response {
  return jsonResponse({
    version: rc.env.APP_VERSION || '1.0.0-worker',
    commit: 'cloudflare-worker',
    date: new Date(STARTED_AT).toISOString(),
  });
}
