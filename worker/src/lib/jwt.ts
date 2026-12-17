import type { Env } from '../types/env';

interface JwkKey extends JsonWebKey {
  kid?: string;
  alg?: string;
  use?: string;
  kty: string;
}

interface JwksCacheEntry {
  keys: JwkKey[];
  fetchedAt: number;
}

const JWKS_TTL_MS = 10 * 60 * 1000;
const jwksCache = new Map<string, JwksCacheEntry>();

function base64UrlToUint8Array(input: string): Uint8Array<ArrayBuffer> {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') +
    '='.repeat((4 - (input.length % 4)) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

function decodeJsonSegment<T>(segment: string): T {
  const bytes = base64UrlToUint8Array(segment);
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
}

async function fetchJwks(jwksUrl: string, forceRefresh = false): Promise<JwkKey[]> {
  const cached = jwksCache.get(jwksUrl);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < JWKS_TTL_MS) {
    return cached.keys;
  }
  const res = await fetch(jwksUrl, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`jwks fetch failed: ${res.status}`);
  }
  const body = (await res.json()) as { keys?: JwkKey[] };
  const keys = Array.isArray(body?.keys) ? body.keys : [];
  jwksCache.set(jwksUrl, { keys, fetchedAt: Date.now() });
  return keys;
}

async function verifySignature(
  alg: string,
  jwk: JwkKey,
  signingInput: BufferSource,
  signature: BufferSource,
): Promise<boolean> {
  if (alg === 'RS256') {
    const key = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify'],
    );
    return crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, signature, signingInput);
  }
  if (alg === 'ES256') {
    const key = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify'],
    );
    return crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, signature, signingInput);
  }
  return false;
}

export async function verifySupabaseJwt(token: string, env: Env): Promise<string> {
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('malformed jwt');
  }

  const header = decodeJsonSegment<{ alg?: string; kid?: string }>(parts[0]);
  const payload = decodeJsonSegment<{
    sub?: string;
    iss?: string;
    aud?: string | string[];
    exp?: number;
    nbf?: number;
  }>(parts[1]);

  const alg = header.alg || '';
  if (alg !== 'RS256' && alg !== 'ES256') {
    throw new Error(`unsupported jwt alg: ${alg}`);
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    throw new Error('token expired');
  }
  if (typeof payload.nbf === 'number' && payload.nbf > nowSec) {
    throw new Error('token not active');
  }

  const baseUrl = (env.SUPABASE_URL || '').replace(/\/+$/, '');
  if (!baseUrl) {
    throw new Error('supabase url not configured');
  }
  const expectedIssuer = `${baseUrl}/auth/v1`;
  if (payload.iss !== expectedIssuer) {
    throw new Error('invalid token issuer');
  }

  const expectedAud = env.SUPABASE_JWT_AUD || 'authenticated';
  const audList = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!audList.includes(expectedAud)) {
    throw new Error('invalid token audience');
  }

  const sub = typeof payload.sub === 'string' ? payload.sub.trim() : '';
  if (!sub) {
    throw new Error('missing sub claim');
  }

  const jwksUrl = env.SUPABASE_JWKS_URL || `${expectedIssuer}/.well-known/jwks.json`;
  let keys = await fetchJwks(jwksUrl, false);
  let matched = keys.filter((k) => !header.kid || k.kid === header.kid);
  if (matched.length === 0) {
    keys = await fetchJwks(jwksUrl, true);
    matched = keys.filter((k) => !header.kid || k.kid === header.kid);
  }
  if (matched.length === 0) {
    throw new Error('signing key not found');
  }

  const signingInput = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  const signature = base64UrlToUint8Array(parts[2]);

  for (const jwk of matched) {
    if (await verifySignature(alg, jwk, signingInput, signature)) {
      return sub;
    }
  }
  throw new Error('invalid token signature');
}
