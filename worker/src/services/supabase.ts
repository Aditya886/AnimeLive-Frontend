import type { Env } from '../types/env';

export async function supabaseUserRequest(
  env: Env,
  userToken: string,
  method: string,
  path: string,
  body?: string,
  extraHeaders: Record<string, string> = {},
): Promise<Response> {
  const baseUrl = (env.SUPABASE_URL || '').replace(/\/+$/, '');
  const anonKey = env.SUPABASE_ANON_KEY || '';
  if (!baseUrl || !anonKey) {
    throw new Error('supabase not configured');
  }
  return fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${userToken}`,
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
    body: body !== undefined ? body : undefined,
  });
}

export async function supabaseAnonRequest(
  env: Env,
  method: string,
  path: string,
  body?: string,
  extraHeaders: Record<string, string> = {},
): Promise<Response> {
  const baseUrl = (env.SUPABASE_URL || '').replace(/\/+$/, '');
  const anonKey = env.SUPABASE_ANON_KEY || '';
  if (!baseUrl || !anonKey) {
    throw new Error('supabase not configured');
  }
  return fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      'Content-Type': 'application/json',
      ...extraHeaders,
    },
    body: body !== undefined ? body : undefined,
  });
}

export function parseContentRangeTotal(header: string | null): number {
  if (!header) return 0;
  const slash = header.lastIndexOf('/');
  if (slash < 0) return 0;
  const totalStr = header.slice(slash + 1).trim();
  if (totalStr === '*' || !/^\d+$/.test(totalStr)) return 0;
  return Number(totalStr);
}
