import { API_BASE } from '../apiBase';
import { isSupabaseConfigured, supabase } from '../supabase';

export class ApiError extends Error {
  readonly status: number;
  readonly isAuthError: boolean;
  readonly isNetworkError: boolean;

  constructor(
    message: string,
    status: number,
    options: { isNetworkError?: boolean } = {},
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.isAuthError = status === 401 || status === 403;
    this.isNetworkError = Boolean(options.isNetworkError);
  }
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  /** When true, requires a valid Supabase session and throws 401 if absent. */
  requireAuth?: boolean;
  /** Retry once after refreshing the Supabase session on HTTP 401. */
  retryOn401?: boolean;
  signal?: AbortSignal;
  timeoutMs?: number;
}

let inflightSession: Promise<string | null> | null = null;

async function getAccessToken(forceRefresh = false): Promise<string | null> {
  if (!isSupabaseConfigured) return null;
  if (forceRefresh) {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      if (error) return null;
      return data.session?.access_token ?? null;
    } catch {
      return null;
    }
  }
  if (!inflightSession) {
    inflightSession = supabase.auth
      .getSession()
      .then(({ data }) => data.session?.access_token ?? null)
      .catch(() => null)
      .finally(() => {
        inflightSession = null;
      });
  }
  return inflightSession;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const {
    method = 'GET',
    body,
    headers = {},
    requireAuth = true,
    retryOn401 = true,
    signal,
    timeoutMs = 15000,
  } = options;

  const base = API_BASE.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${base}${normalizedPath}`;

  let token = await getAccessToken(false);
  if (requireAuth && !token) {
    throw new ApiError('Authentication required', 401);
  }

  const execute = async (bearer: string | null): Promise<Response> => {
    const controller = new AbortController();
    const timer =
      typeof window !== 'undefined'
        ? window.setTimeout(() => controller.abort(), timeoutMs)
        : null;

    const onAbort = () => controller.abort();
    signal?.addEventListener('abort', onAbort, { once: true });

    try {
      const requestHeaders: Record<string, string> = {
        ...headers,
        ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      };

      return await fetch(url, {
        method,
        headers: requestHeaders,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        cache: 'no-store',
        signal: controller.signal,
      });
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        throw new ApiError('Request timed out or was cancelled', 0, {
          isNetworkError: true,
        });
      }
      throw new ApiError(
        (err as Error)?.message || 'Network request failed',
        0,
        { isNetworkError: true },
      );
    } finally {
      if (timer !== null) clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    }
  };

  let res = await execute(token);

  if (res.status === 401 && retryOn401 && isSupabaseConfigured) {
    const refreshed = await getAccessToken(true);
    if (refreshed && refreshed !== token) {
      token = refreshed;
      res = await execute(token);
    }
  }

  if (!res.ok) {
    let errorMessage = `HTTP ${res.status}`;
    try {
      const errPayload = (await res.json()) as {
        error?: string;
        message?: string;
      } | null;
      if (errPayload?.error) errorMessage = errPayload.error;
      else if (errPayload?.message) errorMessage = errPayload.message;
    } catch {
      // ignore non-JSON error body
    }
    throw new ApiError(errorMessage, res.status);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ApiError('Malformed JSON response from server', res.status);
  }
}
