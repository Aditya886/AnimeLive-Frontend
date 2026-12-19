import { getProviderFailoverConfig } from '../../../lib/adsConfig';
import {
  inspectHlsManifestEvent,
  isHlsManifestUrl,
} from './watchBufferPolicy';
import {
  isProviderPlayableOnOrigin,
  listStreamProviderAdapters,
  type RawStreamServer,
  type RawStreamSource,
} from './streamProviderAdapter';

export const MAX_AUTHORIZED_PROVIDERS = 6;

export type SupportedMediaFormat = 'hls' | 'mp4' | 'dash';
export type ProviderAuthConfigStatus =
  | 'authorized'
  | 'unconfigured'
  | 'unsupported';
export type ProviderHealthState = 'available' | 'cooldown' | 'disabled';

export interface AuthorizedProviderDefinition {
  id: string;
  name: string;
  enabled: boolean;
  priority: number;
  supportedFormats: SupportedMediaFormat[];
  authorizationStatus: ProviderAuthConfigStatus;
}

export interface ProviderHealthRecord {
  providerId: string;
  state: ProviderHealthState;
  failureCount: number;
  lastFailureReason: string | null;
  lastFailedAt: number | null;
  cooldownUntil: number | null;
}

export interface ProviderPlaybackCandidate {
  providerId: string;
  providerName: string;
  priority: number;
  format: SupportedMediaFormat;
  url: string;
  serverKey: string | null;
  expectedDurationSeconds?: number | null;
  source: RawStreamSource;
  server?: RawStreamServer;
}

export interface MediaValidationInput {
  url: string;
  format: SupportedMediaFormat;
  httpStatus?: number | null;
  manifestEvent?: Record<string, unknown> | null;
  segmentFailed?: boolean;
  networkError?: boolean;
  mediaError?: boolean;
}

export interface MediaValidationResult {
  playable: boolean;
  reason: string;
}

export function normalizeMediaFormat(
  type: string | undefined,
  url: string,
): SupportedMediaFormat | null {
  const t = String(type || '').toLowerCase();
  if (t === 'hls' || isHlsManifestUrl(url)) return 'hls';
  if (t === 'mp4' || /\.mp4(?:[?#]|$)/i.test(url)) return 'mp4';
  if (t === 'dash' || /\.mpd(?:[?#]|$)/i.test(url)) return 'dash';
  return null;
}

/**
 * Validates that a provider's manifest or media response is genuinely playable
 * rather than treating HTTP 200 alone as success.
 */
export function validateProviderMediaResponse(
  input: MediaValidationInput,
): MediaValidationResult {
  if (input.segmentFailed) {
    return { playable: false, reason: 'segment_load_failed' };
  }
  if (input.networkError) {
    return { playable: false, reason: 'network_error' };
  }
  if (input.mediaError) {
    return { playable: false, reason: 'media_decode_error' };
  }
  if (
    typeof input.httpStatus === 'number' &&
    (input.httpStatus < 200 || input.httpStatus >= 400)
  ) {
    return { playable: false, reason: `http_${input.httpStatus}` };
  }

  if (input.format === 'hls') {
    if (!input.manifestEvent) {
      return { playable: false, reason: 'missing_manifest_response' };
    }
    const inspection = inspectHlsManifestEvent(input.manifestEvent);
    if (!inspection.valid) {
      return { playable: false, reason: `manifest_${inspection.kind}` };
    }
    return { playable: true, reason: 'valid_hls_manifest' };
  }

  if (!input.url) {
    return { playable: false, reason: 'empty_media_url' };
  }
  return { playable: true, reason: 'valid_media_source' };
}

/**
 * Preserves playback position across provider switches only when the
 * replacement source has a compatible timeline (same episode duration within
 * tolerance, or unknown replacement duration).
 */
export function computeCompatibleResumePosition(options: {
  currentTimeSeconds: number;
  previousDurationSeconds?: number | null;
  nextDurationSeconds?: number | null;
  toleranceSeconds?: number;
}): number {
  const {
    currentTimeSeconds,
    previousDurationSeconds,
    nextDurationSeconds,
    toleranceSeconds = 20,
  } = options;
  if (!Number.isFinite(currentTimeSeconds) || currentTimeSeconds <= 0) {
    return 0;
  }
  if (
    typeof nextDurationSeconds === 'number' &&
    Number.isFinite(nextDurationSeconds) &&
    nextDurationSeconds > 0
  ) {
    if (currentTimeSeconds >= nextDurationSeconds - 1) {
      return 0;
    }
    if (
      typeof previousDurationSeconds === 'number' &&
      Number.isFinite(previousDurationSeconds) &&
      previousDurationSeconds > 0 &&
      Math.abs(previousDurationSeconds - nextDurationSeconds) > toleranceSeconds
    ) {
      return 0;
    }
  }
  return currentTimeSeconds;
}

export class MultiProviderFailoverManager {
  private readonly providers = new Map<string, AuthorizedProviderDefinition>();
  private readonly health = new Map<string, ProviderHealthRecord>();
  private readonly maxFailoverAttempts: number;
  private readonly cooldownMs: number;
  private readonly priorityOverrides: Record<string, number>;
  private readonly now: () => number;

  constructor(options?: {
    providers?: AuthorizedProviderDefinition[];
    maxFailoverAttempts?: number;
    cooldownMs?: number;
    priorityOverrides?: Record<string, number>;
    now?: () => number;
  }) {
    const cfg = getProviderFailoverConfig();
    this.maxFailoverAttempts = Math.min(
      MAX_AUTHORIZED_PROVIDERS,
      Math.max(1, options?.maxFailoverAttempts ?? cfg.maxFailoverAttempts),
    );
    this.cooldownMs = Math.max(1_000, options?.cooldownMs ?? cfg.cooldownMs);
    this.priorityOverrides =
      options?.priorityOverrides ?? cfg.priorityOverrides;
    this.now = options?.now ?? (() => Date.now());

    for (const provider of options?.providers ?? []) {
      this.registerProvider(provider);
    }
  }

  registerProvider(definition: AuthorizedProviderDefinition): void {
    const id = definition.id.trim().toLowerCase();
    if (!id) return;
    if (
      !this.providers.has(id) &&
      this.providers.size >= MAX_AUTHORIZED_PROVIDERS
    ) {
      throw new Error(
        `Cannot register more than ${MAX_AUTHORIZED_PROVIDERS} authorized providers.`,
      );
    }
    const overridePrio = this.priorityOverrides[id];
    const normalized: AuthorizedProviderDefinition = {
      ...definition,
      id,
      priority:
        typeof overridePrio === 'number' ? overridePrio : definition.priority,
    };
    this.providers.set(id, normalized);
    if (!this.health.has(id)) {
      this.health.set(id, {
        providerId: id,
        state: normalized.enabled ? 'available' : 'disabled',
        failureCount: 0,
        lastFailureReason: null,
        lastFailedAt: null,
        cooldownUntil: null,
      });
    }
  }

  getProvider(providerId: string): AuthorizedProviderDefinition | null {
    return this.providers.get(providerId.trim().toLowerCase()) ?? null;
  }

  getHealth(providerId: string): ProviderHealthRecord | null {
    const id = providerId.trim().toLowerCase();
    const rec = this.health.get(id);
    if (!rec) return null;
    if (
      rec.state === 'cooldown' &&
      rec.cooldownUntil !== null &&
      this.now() >= rec.cooldownUntil
    ) {
      rec.state = 'available';
      rec.cooldownUntil = null;
    }
    return { ...rec };
  }

  listHealth(): ProviderHealthRecord[] {
    return [...this.providers.keys()]
      .map((id) => this.getHealth(id))
      .filter((r): r is ProviderHealthRecord => Boolean(r));
  }

  isProviderEligible(providerId: string, origin?: string): boolean {
    const id = providerId.trim().toLowerCase();
    const def = this.providers.get(id);
    if (!def || !def.enabled) return false;
    if (def.authorizationStatus !== 'authorized') return false;
    if (!isProviderPlayableOnOrigin(id, origin)) return false;

    const health = this.getHealth(id);
    if (!health || health.state !== 'available') return false;
    return true;
  }

  markProviderFailed(providerId: string, reason: string): ProviderHealthRecord | null {
    const id = providerId.trim().toLowerCase();
    const def = this.providers.get(id);
    if (!def) return null;
    const now = this.now();
    const prev = this.health.get(id);
    const next: ProviderHealthRecord = {
      providerId: id,
      state: 'cooldown',
      failureCount: (prev?.failureCount ?? 0) + 1,
      lastFailureReason: reason,
      lastFailedAt: now,
      cooldownUntil: now + this.cooldownMs,
    };
    this.health.set(id, next);
    console.warn('[AnimeLive ProviderFailover] Provider marked unavailable', {
      providerId: id,
      reason,
      failureCount: next.failureCount,
      cooldownUntil: next.cooldownUntil,
    });
    return { ...next };
  }

  markProviderHealthy(providerId: string): void {
    const id = providerId.trim().toLowerCase();
    const def = this.providers.get(id);
    if (!def) return;
    this.health.set(id, {
      providerId: id,
      state: def.enabled ? 'available' : 'disabled',
      failureCount: 0,
      lastFailureReason: null,
      lastFailedAt: null,
      cooldownUntil: null,
    });
  }

  resetCooldowns(): void {
    for (const id of this.providers.keys()) {
      this.markProviderHealthy(id);
    }
  }

  getMaxFailoverAttempts(): number {
    return this.maxFailoverAttempts;
  }

  listRegisteredProviders(): AuthorizedProviderDefinition[] {
    return [...this.providers.values()].sort((a, b) => a.priority - b.priority);
  }

  /**
   * Builds an ordered list of playable candidates across eligible authorized
   * providers, sorted by configured priority and capped at maxFailoverAttempts.
   */
  planCandidates(
    servers: RawStreamServer[],
    options?: { origin?: string; episodeId?: string },
  ): ProviderPlaybackCandidate[] {
    if (!Array.isArray(servers) || servers.length === 0) return [];
    const candidates: ProviderPlaybackCandidate[] = [];

    for (const server of servers) {
      const providerId = String(server?.provider || '').trim().toLowerCase();
      if (!providerId || !this.isProviderEligible(providerId, options?.origin)) {
        continue;
      }
      const def = this.providers.get(providerId)!;
      for (const source of server.sources ?? []) {
        if (!source?.url || source.verification === 'unsupported') continue;
        const format = normalizeMediaFormat(source.type, source.url);
        if (!format || !def.supportedFormats.includes(format)) continue;
        candidates.push({
          providerId: def.id,
          providerName: def.name,
          priority: def.priority,
          format,
          url: source.url,
          serverKey: server.name ? `${server.lang ?? 'sub'}:${server.name}` : null,
          source,
          server,
        });
      }
    }

    candidates.sort((a, b) => a.priority - b.priority);

    // Deduplicate by providerId so one failing provider cannot consume
    // multiple failover slots before trying the next eligible provider.
    const seenProviders = new Set<string>();
    const perProvider: ProviderPlaybackCandidate[] = [];
    for (const candidate of candidates) {
      if (seenProviders.has(candidate.providerId)) continue;
      seenProviders.add(candidate.providerId);
      perProvider.push(candidate);
      if (perProvider.length >= this.maxFailoverAttempts) break;
    }
    return perProvider;
  }
}

/**
 * Creates a MultiProviderFailoverManager populated only with genuinely
 * authorized provider adapters for the active origin (up to 6). Never
 * registers placeholder providers or re-enables Zenbu on animelive.cc.
 */
export function createAuthorizedFailoverManager(options?: {
  origin?: string;
  maxFailoverAttempts?: number;
  cooldownMs?: number;
  priorityOverrides?: Record<string, number>;
  now?: () => number;
}): MultiProviderFailoverManager {
  const manager = new MultiProviderFailoverManager({
    maxFailoverAttempts: options?.maxFailoverAttempts,
    cooldownMs: options?.cooldownMs,
    priorityOverrides: options?.priorityOverrides,
    now: options?.now,
  });
  const { supported, unsupported } = listStreamProviderAdapters();
  const ordered = [...supported, ...unsupported].slice(0, MAX_AUTHORIZED_PROVIDERS);
  let idx = 1;
  for (const adapter of ordered) {
    const playable = isProviderPlayableOnOrigin(adapter.id, options?.origin);
    manager.registerProvider({
      id: adapter.id,
      name: adapter.displayName,
      enabled: playable,
      priority: idx,
      supportedFormats: ['hls', 'mp4', 'dash'],
      authorizationStatus:
        adapter.authorizationStatus === 'supported' && playable
          ? 'authorized'
          : playable
            ? 'authorized'
            : 'unsupported',
    });
    idx += 1;
  }
  return manager;
}

export function resolveServerProviderId(
  url: string,
  servers: RawStreamServer[] | null | undefined,
  serverKey?: string | null,
): string | undefined {
  if (!Array.isArray(servers) || servers.length === 0) return undefined;
  if (serverKey) {
    const idx = serverKey.indexOf(':');
    const name = idx > 0 ? serverKey.slice(idx + 1) : serverKey;
    const byName = servers.find((s) => s?.name === name && s?.provider);
    if (byName?.provider) return byName.provider.toLowerCase();
  }
  for (const srv of servers) {
    if (!srv?.provider) continue;
    if ((srv.sources ?? []).some((s) => s?.url === url)) {
      return srv.provider.toLowerCase();
    }
  }
  return undefined;
}
