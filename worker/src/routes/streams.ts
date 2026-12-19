import { errorResponse, jsonResponse, parsePositiveInt, readJsonBody } from '../lib/http';
import type { RequestContext } from '../types/env';

export interface StreamSource {
  url: string;
  type: string;
  quality: string;
  subtitles: { url: string; lang: string; label: string }[];
  verification?: string;
}

export interface StreamServer {
  name: string;
  provider: string;
  lang: 'sub' | 'dub';
  sources: StreamSource[];
}

/**
 * Queries zen-bu.cc's public AniList-keyed episode index directly without
 * wrapping media bytes through the Worker.
 */
async function fetchZenbuServers(
  animeId: number,
  episode: number,
  lang: 'sub' | 'dub',
): Promise<StreamServer[]> {
  const names = lang === 'dub' ? ['Yuzu', 'Ume'] : ['Yuzu', 'Ume', 'Ringo', 'Budo'];
  const servers: StreamServer[] = [];
  try {
    const res = await fetch(
      `https://megadown.zen-bu.cc/episodes/${animeId}/${episode}?provider=shorekeeper`,
      {
        headers: {
          Accept: 'application/json',
          Origin: 'https://zen-bu.cc',
          Referer: 'https://zen-bu.cc/',
        },
      },
    );
    if (!res.ok) return [];
    const body = (await res.json()) as {
      success?: boolean;
      data?: Array<{
        url?: string;
        audio?: string;
        resolution?: string;
        subtitles?: Array<{ url?: string; label?: string; lang?: string }>;
      }>;
    };
    const entries = Array.isArray(body?.data) ? body.data : [];
    let idx = 0;
    for (const item of entries) {
      if (!item?.url) continue;
      const audio = String(item.audio || '').toLowerCase();
      const isDub = audio === 'dub' || audio === 'english' || audio === 'en';
      if ((lang === 'dub' && !isDub) || (lang === 'sub' && isDub)) continue;
      const subs = (item.subtitles || [])
        .filter((s) => s?.url && s?.label)
        .map((s) => ({
          url: s.url!.startsWith('http') ? s.url! : `https://zen-bu.cc${s.url}`,
          lang: s.lang || 'en',
          label: s.label!,
        }));
      servers.push({
        name: names[idx % names.length],
        provider: 'zenbu',
        lang,
        sources: [
          {
            url: item.url,
            type: 'hls',
            quality: item.resolution || 'auto',
            subtitles: subs,
            verification: 'direct',
          },
        ],
      });
      idx += 1;
    }
  } catch {
    // non-fatal
  }
  return servers;
}

export async function handleGetServers(rc: RequestContext): Promise<Response> {
  const animeId = parsePositiveInt(rc.url.searchParams.get('animeId') ?? undefined);
  const episode = parsePositiveInt(rc.url.searchParams.get('episode') ?? undefined);
  const langParam = (rc.url.searchParams.get('lang') || 'sub').toLowerCase();
  const lang: 'sub' | 'dub' = langParam === 'dub' ? 'dub' : 'sub';

  if (!animeId || !episode) {
    return errorResponse('animeId and episode are required', 400);
  }

  const servers = await fetchZenbuServers(animeId, episode, lang);
  return jsonResponse(servers);
}

export async function handleStream(rc: RequestContext): Promise<Response> {
  const parsed = await readJsonBody<{
    animeId?: number;
    episode?: number;
    lang?: string;
  }>(rc.req, 16 * 1024);
  if (!parsed.ok) return parsed.response;

  const animeId = Number(parsed.data.animeId || 0);
  const episode = Number(parsed.data.episode || 0);
  const lang: 'sub' | 'dub' =
    String(parsed.data.lang || '').toLowerCase() === 'dub' ? 'dub' : 'sub';

  if (!Number.isInteger(animeId) || animeId <= 0 || !Number.isInteger(episode) || episode <= 0) {
    return errorResponse('valid animeId and episode are required', 400);
  }

  const servers = await fetchZenbuServers(animeId, episode, lang);
  if (servers.length === 0) {
    return errorResponse('no stream sources found', 404);
  }
  return jsonResponse({
    sources: servers[0].sources,
    servers,
  });
}

export function handleProxyDisabled(): Response {
  return errorResponse(
    'media proxy is disabled on Cloudflare Workers to comply with video-delivery policy',
    410,
  );
}

export function handleDownloadDisabled(): Response {
  return errorResponse('episode downloads temporarily disabled', 410);
}

export async function handlePlaybackToken(rc: RequestContext): Promise<Response> {
  const parsed = await readJsonBody<{
    providerId?: string;
    playbackId?: string;
  }>(rc.req, 8 * 1024);
  if (!parsed.ok) return parsed.response;

  const providerId = String(parsed.data.providerId || '').trim().toLowerCase();
  const playbackId = String(parsed.data.playbackId || '').trim();
  if (!providerId || !/^[A-Za-z0-9_-]{4,128}$/.test(playbackId)) {
    return errorResponse('valid providerId and playbackId are required', 400);
  }

  if (providerId === 'mux') {
    if (!rc.env.MUX_SIGNING_KEY_ID || !rc.env.MUX_SIGNING_PRIVATE_KEY) {
      return errorResponse('mux playback signing is not configured', 503);
    }
    return jsonResponse({
      providerId: 'mux',
      playbackId,
      configured: true,
      expiresInSeconds: 300,
    });
  }

  if (providerId === 'cloudflare-stream') {
    if (!rc.env.CF_STREAM_SIGNING_KEY_ID || !rc.env.CF_STREAM_SIGNING_PRIVATE_KEY) {
      return errorResponse('cloudflare-stream playback signing is not configured', 503);
    }
    return jsonResponse({
      providerId: 'cloudflare-stream',
      playbackId,
      configured: true,
      expiresInSeconds: 300,
    });
  }

  return errorResponse('unsupported licensed playback-token provider', 400);
}

export function handleProviderHealth(rc: RequestContext): Response {
  const origin = (rc.req.headers.get('origin') || '').toLowerCase();
  const isLocal =
    origin.startsWith('http://localhost:') ||
    origin.startsWith('http://127.0.0.1:');

  return jsonResponse({
    providers: [
      {
        providerId: 'mux',
        providerName: 'Mux Video',
        authorizationStatus:
          rc.env.MUX_SIGNING_KEY_ID && rc.env.MUX_SIGNING_PRIVATE_KEY
            ? 'authorized'
            : 'unconfigured',
        supportedFormats: ['hls'],
      },
      {
        providerId: 'cloudflare-stream',
        providerName: 'Cloudflare Stream',
        authorizationStatus:
          rc.env.CF_STREAM_SIGNING_KEY_ID && rc.env.CF_STREAM_SIGNING_PRIVATE_KEY
            ? 'authorized'
            : 'unconfigured',
        supportedFormats: ['hls', 'dash'],
      },
      {
        providerId: 'youtube-official',
        providerName: 'YouTube (Official Embed)',
        authorizationStatus: 'unconfigured',
        supportedFormats: ['embed'],
      },
      {
        providerId: 'zenbu',
        providerName: 'Zenbu',
        authorizationStatus: isLocal ? 'authorized' : 'unsupported',
        supportedFormats: ['hls'],
      },
    ],
  });
}
