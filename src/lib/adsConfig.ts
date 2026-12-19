export type ImaFailurePolicy = 'proceed' | 'block';

type EnvSource = Record<string, unknown>;

function readEnv(env?: EnvSource): EnvSource {
  if (env) return env;
  return (import.meta.env ?? {}) as EnvSource;
}

function parsePositiveInt(
  raw: unknown,
  fallback: number,
  min = 1,
  max = Number.MAX_SAFE_INTEGER,
): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < min) return fallback;
  return Math.min(max, Math.floor(n));
}

function parseProviderPriorities(raw: unknown): Record<string, number> {
  if (typeof raw !== 'string' || !raw.trim()) return {};
  const trimmed = raw.trim();
  if (trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown>;
      if (!parsed || typeof parsed !== 'object') return {};
      const out: Record<string, number> = {};
      for (const [key, val] of Object.entries(parsed)) {
        const n = Number(val);
        if (key.trim() && Number.isFinite(n) && n >= 0) {
          out[key.trim().toLowerCase()] = Math.floor(n);
        }
      }
      return out;
    } catch {
      return {};
    }
  }
  const out: Record<string, number> = {};
  for (const part of trimmed.split(',')) {
    const [rawKey, rawVal] = part.split(':');
    const key = (rawKey || '').trim().toLowerCase();
    const n = Number((rawVal || '').trim());
    if (key && Number.isFinite(n) && n >= 0) {
      out[key] = Math.floor(n);
    }
  }
  return out;
}

export function isValidAdSensePublisherId(id: string): boolean {
  return /^ca-pub-\d{10,20}$/.test(String(id || '').trim());
}

export function isValidAdSenseSlotId(slot: string): boolean {
  return /^\d{6,20}$/.test(String(slot || '').trim());
}

export function isValidVastTagUrl(url: string): boolean {
  const trimmed = String(url || '').trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getAdSenseConfig(env?: EnvSource) {
  const src = readEnv(env);
  const publisherId = String(
    src.VITE_ADSENSE_CLIENT_ID ?? src.VITE_ADSENSE_PUBLISHER_ID ?? '',
  ).trim();
  const explicitDisabled =
    String(src.VITE_ADSENSE_ENABLED ?? '').trim().toLowerCase() === 'false';
  return {
    enabled: !explicitDisabled && isValidAdSensePublisherId(publisherId),
    publisherId,
    slots: {
      home: String(src.VITE_ADSENSE_SLOT_HOME ?? src.VITE_ADSENSE_HOME_SLOT ?? '').trim(),
      detail: String(src.VITE_ADSENSE_SLOT_DETAIL ?? src.VITE_ADSENSE_DETAIL_SLOT ?? '').trim(),
      search: String(src.VITE_ADSENSE_SLOT_SEARCH ?? src.VITE_ADSENSE_SEARCH_SLOT ?? '').trim(),
      footer: String(src.VITE_ADSENSE_SLOT_FOOTER ?? src.VITE_ADSENSE_FOOTER_SLOT ?? '').trim(),
    },
  };
}

export function getImaPrerollConfig(env?: EnvSource) {
  const src = readEnv(env);
  const vastTagUrl = String(src.VITE_IMA_VAST_TAG_URL ?? '').trim();
  const flagEnabled =
    String(src.VITE_IMA_PREROLL_ENABLED ?? '').trim().toLowerCase() === 'true';
  const adTimeoutMs = parsePositiveInt(
    src.VITE_IMA_AD_TIMEOUT_MS,
    5000,
    1000,
    30_000,
  );
  const failurePolicy: ImaFailurePolicy =
    String(src.VITE_IMA_FAILURE_POLICY ?? 'proceed')
      .trim()
      .toLowerCase() === 'block'
      ? 'block'
      : 'proceed';
  return {
    enabled: flagEnabled && isValidVastTagUrl(vastTagUrl),
    vastTagUrl,
    adTimeoutMs,
    failurePolicy,
  };
}

export function getProviderFailoverConfig(env?: EnvSource) {
  const src = readEnv(env);
  return {
    maxProviders: 6,
    maxFailoverAttempts: parsePositiveInt(
      src.VITE_PROVIDER_MAX_FAILOVER_ATTEMPTS,
      6,
      1,
      6,
    ),
    cooldownMs: parsePositiveInt(
      src.VITE_PROVIDER_COOLDOWN_MS,
      120_000,
      5000,
      3_600_000,
    ),
    priorityOverrides: parseProviderPriorities(src.VITE_PROVIDER_PRIORITIES),
  };
}
