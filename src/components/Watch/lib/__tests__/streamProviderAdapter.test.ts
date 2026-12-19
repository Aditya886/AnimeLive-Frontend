import { afterEach, describe, expect, it } from 'vitest';
import {
  STREAMING_UNAVAILABLE_MESSAGE,
  type RawStreamServer,
  filterAuthorizedServers,
  filterAuthorizedStreamSources,
  isProviderPlayableOnOrigin,
  listStreamProviderAdapters,
  registerStreamProviderAdapter,
  unregisterStreamProviderAdapter,
} from '../streamProviderAdapter';

describe('streamProviderAdapter', () => {
  afterEach(() => {
    unregisterStreamProviderAdapter('licensed-hls');
  });

  it('classifies zenbu as unsupported in production while allowing localhost dev', () => {
    const { unsupported } = listStreamProviderAdapters();
    expect(unsupported.some((a) => a.id === 'zenbu')).toBe(true);

    expect(isProviderPlayableOnOrigin('zenbu', 'https://animelive.cc')).toBe(false);
    expect(isProviderPlayableOnOrigin('zenbu', 'https://www.animelive.cc')).toBe(false);
    expect(isProviderPlayableOnOrigin('unknown-provider', 'https://animelive.cc')).toBe(false);
    expect(isProviderPlayableOnOrigin('zenbu', 'http://localhost:3000')).toBe(true);
  });

  it('filters out unsupported zenbu servers and /stream sources on animelive.cc', () => {
    const servers: RawStreamServer[] = [
      {
        name: 'Yuzu',
        provider: 'zenbu',
        lang: 'sub',
        sources: [
          {
            url: 'https://edge.vidcdn-904.workers.dev/hls/abc/master.m3u8',
            type: 'hls',
            quality: '1080p',
            verification: 'direct',
            subtitles: [{ url: 'https://subs.example.com/en.vtt', lang: 'en', label: 'English' }],
          },
        ],
      },
    ];

    expect(filterAuthorizedServers(servers, 'https://animelive.cc')).toEqual([]);
    expect(
      filterAuthorizedStreamSources(servers[0].sources, servers, 'https://animelive.cc'),
    ).toEqual([]);

    expect(filterAuthorizedServers(servers, 'http://localhost:3000')).toHaveLength(1);
    expect(
      filterAuthorizedStreamSources(servers[0].sources, servers, 'http://localhost:3000'),
    ).toHaveLength(1);
    expect(STREAMING_UNAVAILABLE_MESSAGE).toBe(
      'Streaming is temporarily unavailable for this episode.',
    );
  });

  it('supports plugging in an authorized replacement provider without modifying Player.tsx', () => {
    registerStreamProviderAdapter({
      id: 'licensed-hls',
      displayName: 'Licensed HLS',
      authorizationStatus: 'supported',
      supportsOrigin: (origin) => origin === 'https://animelive.cc',
    });

    const { supported } = listStreamProviderAdapters();
    expect(supported.some((a) => a.id === 'licensed-hls')).toBe(true);

    const servers: RawStreamServer[] = [
      {
        name: 'Yuzu',
        provider: 'zenbu',
        sources: [{ url: 'https://edge.vidcache.workers.dev/hls/decoy/master.m3u8', type: 'hls' }],
      },
      {
        name: 'Official',
        provider: 'licensed-hls',
        sources: [
          {
            url: 'https://cdn.authorized.example/anime/ep1/master.m3u8',
            type: 'hls',
            quality: '1080p',
            verification: 'direct',
            subtitles: [{ url: 'https://cdn.authorized.example/anime/ep1/en.vtt', lang: 'en', label: 'English' }],
          },
        ],
      },
    ];

    const prodServers = filterAuthorizedServers(servers, 'https://animelive.cc');
    expect(prodServers).toHaveLength(1);
    expect(prodServers[0].name).toBe('Official');
    expect(prodServers[0].sources?.[0].subtitles).toHaveLength(1);
  });
});
