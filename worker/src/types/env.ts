export interface Env {
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  SUPABASE_JWKS_URL?: string;
  SUPABASE_JWT_AUD?: string;
  ANILIST_GRAPHQL_URL?: string;
  CORS_ORIGINS?: string;
  OAUTH_REDIRECT_URL?: string;
  APP_VERSION?: string;

  // Optional OAuth sync
  MAL_CLIENT_ID?: string;
  MAL_CLIENT_SECRET?: string;
  ANILIST_CLIENT_ID?: string;
  ANILIST_CLIENT_SECRET?: string;

  // Optional TMDB fallback
  TMDB_READ_ACCESS_TOKEN?: string;

  // Optional internal token gate
  INTERNAL_TOKEN?: string;
  INTERNAL_ENFORCE?: string;
  TRUSTED_UA_PREFIXES?: string;
  TRUSTED_ORIGINS?: string;

  // Optional licensed video provider server-side signing secrets
  MUX_SIGNING_KEY_ID?: string;
  MUX_SIGNING_PRIVATE_KEY?: string;
  CF_STREAM_SIGNING_KEY_ID?: string;
  CF_STREAM_SIGNING_PRIVATE_KEY?: string;
}

export interface AuthContext {
  userId: string;
  rawToken: string;
}

export interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

export interface RequestContext {
  req: Request;
  url: URL;
  env: Env;
  ctx: WorkerExecutionContext;
  params: Record<string, string>;
  auth?: AuthContext;
}
