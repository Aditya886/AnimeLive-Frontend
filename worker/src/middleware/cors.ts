import type { Env } from '../types/env';

const DEFAULT_ALLOWED_ORIGINS = [
  'https://animelive.cc',
  'https://www.animelive.cc',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

export function getAllowedOrigins(env: Env): Set<string> {
  const set = new Set(DEFAULT_ALLOWED_ORIGINS);
  if (env.CORS_ORIGINS) {
    for (const raw of env.CORS_ORIGINS.split(',')) {
      const o = raw.trim();
      if (o) set.add(o);
    }
  }
  return set;
}

export function applyCorsHeaders(
  headers: Headers,
  origin: string | null,
  env: Env,
): void {
  const allowed = getAllowedOrigins(env);
  if (origin && allowed.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Credentials', 'true');
  }
  headers.set(
    'Access-Control-Allow-Methods',
    'GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS',
  );
  headers.set(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization, Range',
  );
  headers.set(
    'Access-Control-Expose-Headers',
    'Content-Type, Content-Length, Accept-Ranges, Content-Range, Cache-Control',
  );
  headers.set('Access-Control-Max-Age', '86400');
  headers.set('Vary', 'Origin');
}

export function handlePreflight(req: Request, env: Env): Response {
  const headers = new Headers();
  applyCorsHeaders(headers, req.headers.get('Origin'), env);
  return new Response(null, { status: 204, headers });
}
