import { afterEach, describe, expect, it } from 'vitest';
import {
  MAX_AUTHORIZED_PROVIDERS,
  MultiProviderFailoverManager,
  computeCompatibleResumePosition,
  createAuthorizedFailoverManager,
  resolveServerProviderId,
  validateProviderMediaResponse,
} from '../multiProviderFailover';
import {
  registerStreamProviderAdapter,
  unregisterStreamProviderAdapter,
} from '../streamProviderAdapter';

const TEST_PROVIDERS = [
  'alpha-cdn',
  'beta-cdn',
  'gamma-cdn',
  'delta-cdn',
  'epsilon-cdn',
  'zeta-cdn',
  'eta-cdn',
];

function registerAuthorizedTestProvider(id: string) {
  registerStreamProviderAdapter({
    id,
    displayName: id,
    authorizationStatus: 'supported',
    supportsOrigin: (origin) => origin === 'https://animelive.cc',
  });
}

describe('MultiProviderFailoverManager', () => {
  afterEach(() => {
    for (const id of TEST_PROVIDERS) {
      unregisterStreamProviderAdapter(id);
    }
  });

  it('supports up to 6 authorized providers and sorts by priority', () => {
    const manager = new MultiProviderFailoverManager();
    for (let i = 0; i < MAX_AUTHORIZED_PROVIDERS; i += 1) {
      const id = TEST_PROVIDERS[i];
      registerAuthorizedTestProvider(id);
      manager.registerProvider({
        id,
        name: id,
        enabled: true,
        priority: MAX_AUTHORIZED_PROVIDERS - i,
        supportedFormats: ['hls'],
        authorizationStatus: 'authorized',
      });
    }

    expect(() =>
      manager.registerProvider({
        id: TEST_PROVIDERS[6],
        name: 'Seventh',
        enabled: true,
        priority: 7,
        supportedFormats: ['hls'],
        authorizationStatus: 'authorized',
      }),
    ).toThrow(/6/);

    const planned = manager.planCandidates(
      [
        {
          name: 'Alpha',
          provider: 'alpha-cdn',
          sources: [{ url: 'https://a.example/master.m3u8', type: 'hls' }],
        },
        {
          name: 'Zeta',
          provider: 'zeta-cdn',
          sources: [{ url: 'https://z.example/master.m3u8', type: 'hls' }],
        },
      ],
      { origin: 'https://animelive.cc' },
    );

    expect(planned.map((c) => c.providerId)).toEqual(['zeta-cdn', 'alpha-cdn']);
  });

  it('validates primary provider success vs invalid HTTP 200, empty manifest, and segment failure', () => {
    const valid = validateProviderMediaResponse({
      url: 'https://a.example/master.m3u8',
      format: 'hls',
      httpStatus: 200,
      manifestEvent: {
        url: 'https://a.example/master.m3u8',
        response: {
          code: 200,
          data: '#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=1800000\nindex.m3u8\n',
        },
      },
    });
    expect(valid).toEqual({ playable: true, reason: 'valid_hls_manifest' });

    const emptyManifest = validateProviderMediaResponse({
      url: 'https://a.example/master.m3u8',
      format: 'hls',
      httpStatus: 200,
      manifestEvent: {
        url: 'https://a.example/master.m3u8',
        response: { code: 200, data: '' },
      },
    });
    expect(emptyManifest).toEqual({ playable: false, reason: 'manifest_empty' });

    const invalidHttp200 = validateProviderMediaResponse({
      url: 'https://a.example/master.m3u8',
      format: 'hls',
      httpStatus: 200,
      manifestEvent: {
        url: 'https://a.example/master.m3u8',
        response: { code: 200, data: '<html><body>Error</body></html>' },
      },
    });
    expect(invalidHttp200).toEqual({ playable: false, reason: 'manifest_html' });

    const segmentFailure = validateProviderMediaResponse({
      url: 'https://a.example/master.m3u8',
      format: 'hls',
      httpStatus: 200,
      segmentFailed: true,
    });
    expect(segmentFailure).toEqual({
      playable: false,
      reason: 'segment_load_failed',
    });
  });

  it('fails over from primary to secondary provider, enforces cooldown, and handles all providers unavailable', () => {
    let clock = 1_000_000;
    registerAuthorizedTestProvider('alpha-cdn');
    registerAuthorizedTestProvider('beta-cdn');

    const manager = new MultiProviderFailoverManager({
      cooldownMs: 30_000,
      now: () => clock,
      providers: [
        {
          id: 'alpha-cdn',
          name: 'Alpha',
          enabled: true,
          priority: 1,
          supportedFormats: ['hls'],
          authorizationStatus: 'authorized',
        },
        {
          id: 'beta-cdn',
          name: 'Beta',
          enabled: true,
          priority: 2,
          supportedFormats: ['hls'],
          authorizationStatus: 'authorized',
        },
      ],
    });

    const servers = [
      {
        name: 'Alpha',
        provider: 'alpha-cdn',
        sources: [{ url: 'https://a.example/master.m3u8', type: 'hls' }],
      },
      {
        name: 'Beta',
        provider: 'beta-cdn',
        sources: [{ url: 'https://b.example/master.m3u8', type: 'hls' }],
      },
    ];

    expect(
      manager.planCandidates(servers, { origin: 'https://animelive.cc' }).map((c) => c.providerId),
    ).toEqual(['alpha-cdn', 'beta-cdn']);

    // Primary fails -> goes into cooldown -> secondary becomes first candidate
    manager.markProviderFailed('alpha-cdn', 'manifest_empty');
    expect(manager.getHealth('alpha-cdn')?.state).toBe('cooldown');
    expect(
      manager.planCandidates(servers, { origin: 'https://animelive.cc' }).map((c) => c.providerId),
    ).toEqual(['beta-cdn']);

    // Secondary also fails -> all providers unavailable
    manager.markProviderFailed('beta-cdn', 'segment_load_failed');
    expect(
      manager.planCandidates(servers, { origin: 'https://animelive.cc' }),
    ).toEqual([]);

    // After cooldown expires, providers become eligible again
    clock += 31_000;
    expect(
      manager.planCandidates(servers, { origin: 'https://animelive.cc' }).map((c) => c.providerId),
    ).toEqual(['alpha-cdn', 'beta-cdn']);
  });

  it('preserves playback position only when the replacement timeline is compatible', () => {
    expect(
      computeCompatibleResumePosition({
        currentTimeSeconds: 325,
        previousDurationSeconds: 1440,
        nextDurationSeconds: 1445,
      }),
    ).toBe(325);

    expect(
      computeCompatibleResumePosition({
        currentTimeSeconds: 325,
        previousDurationSeconds: 1440,
        nextDurationSeconds: 600,
      }),
    ).toBe(0);

    expect(
      computeCompatibleResumePosition({
        currentTimeSeconds: 500,
        previousDurationSeconds: 480,
        nextDurationSeconds: 480,
      }),
    ).toBe(0);
  });

  it('rejects disabled providers, unsupported production origins, retry exhaustion, and keeps cooldown across episode changes', () => {
    registerAuthorizedTestProvider('alpha-cdn');
    registerAuthorizedTestProvider('beta-cdn');
    registerAuthorizedTestProvider('gamma-cdn');

    // Unsupported production origin: zenbu is never authorized on animelive.cc
    const prodManager = createAuthorizedFailoverManager({
      origin: 'https://animelive.cc',
    });
    expect(prodManager.isProviderEligible('zenbu', 'https://animelive.cc')).toBe(false);
    const zenbuServers = [
      {
        name: 'Yuzu',
        provider: 'zenbu',
        sources: [{ url: 'https://edge.vidcache.workers.dev/hls/abc/master.m3u8', type: 'hls' }],
      },
    ];
    expect(prodManager.planCandidates(zenbuServers, { origin: 'https://animelive.cc' })).toEqual([]);

    // Disabled provider rejection + retry exhaustion cap (maxFailoverAttempts: 2)
    let clock = 10_000;
    const manager = new MultiProviderFailoverManager({
      maxFailoverAttempts: 2,
      cooldownMs: 60_000,
      now: () => clock,
      providers: [
        {
          id: 'alpha-cdn',
          name: 'Alpha (disabled)',
          enabled: false,
          priority: 1,
          supportedFormats: ['hls'],
          authorizationStatus: 'authorized',
        },
        {
          id: 'beta-cdn',
          name: 'Beta',
          enabled: true,
          priority: 2,
          supportedFormats: ['hls'],
          authorizationStatus: 'authorized',
        },
        {
          id: 'gamma-cdn',
          name: 'Gamma',
          enabled: true,
          priority: 3,
          supportedFormats: ['hls'],
          authorizationStatus: 'authorized',
        },
      ],
    });

    const servers = [
      {
        name: 'Alpha',
        provider: 'alpha-cdn',
        sources: [{ url: 'https://a.example/ep1.m3u8', type: 'hls' }],
      },
      {
        name: 'Beta',
        provider: 'beta-cdn',
        sources: [{ url: 'https://b.example/ep1.m3u8', type: 'hls' }],
      },
      {
        name: 'Gamma',
        provider: 'gamma-cdn',
        sources: [{ url: 'https://c.example/ep1.m3u8', type: 'hls' }],
      },
    ];

    // Disabled alpha-cdn is excluded; cap is 2 so beta-cdn & gamma-cdn are planned
    expect(
      manager.planCandidates(servers, { origin: 'https://animelive.cc' }).map((c) => c.providerId),
    ).toEqual(['beta-cdn', 'gamma-cdn']);
    expect(resolveServerProviderId('https://b.example/ep1.m3u8', servers)).toBe('beta-cdn');

    // Episode 1 fails on beta-cdn -> beta-cdn enters cooldown
    manager.markProviderFailed('beta-cdn', 'manifest_empty');

    // Episode 2 starts during beta-cdn cooldown -> gamma-cdn is selected immediately
    const ep2Servers = [
      {
        name: 'Beta',
        provider: 'beta-cdn',
        sources: [{ url: 'https://b.example/ep2.m3u8', type: 'hls' }],
      },
      {
        name: 'Gamma',
        provider: 'gamma-cdn',
        sources: [{ url: 'https://c.example/ep2.m3u8', type: 'hls' }],
      },
    ];
    expect(
      manager.planCandidates(ep2Servers, { origin: 'https://animelive.cc', episodeId: '2' }).map((c) => c.providerId),
    ).toEqual(['gamma-cdn']);
  });
});
