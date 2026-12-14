import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LuCaptions, LuInfo, LuMic, LuPlay, LuStar } from 'react-icons/lu';
import type { Anime } from '../../hooks/animeInterface';
import { infoPathFor, watchPathFor } from '../../utils/animePaths';
import { resolveDisplayTitle } from '../../lib/displayLanguage';
import {
  ensureTrackCounts,
  useTrackCounts,
  type TrackCounts,
} from '../../lib/audioTracks';
import { ANIRAKU_API_BASE } from '../../hooks/useApi';
import '../Home/HomeSections.css';

interface CardItemProps {
  anime: Anime;
  posterOnly?: boolean;
  showSummary?: boolean;
  rank?: number;
}

const CardItem: React.FC<CardItemProps> = ({ anime, rank }) => {
  const displayTitle = resolveDisplayTitle(anime.title);
  const [imgFailed, setImgFailed] = useState(false);

  const year = anime.releaseDate || '';
  const format = anime.type || '';
  const rawScore = anime.rating;
  const score = rawScore ? Math.round(rawScore * 10) : null;

  const currentEpisode = useMemo(() => {
    const total = anime.totalEpisodes ?? 0;
    if (anime.nextAiringEpisode?.airingAt) {
      const airingAt = anime.nextAiringEpisode.airingAt;
      const ep = anime.nextAiringEpisode.episode;
      const aired = airingAt > Math.floor(Date.now() / 1000) ? ep - 1 : ep;
      if (aired > 0) return total > 0 && aired !== total ? `${aired}/${total}` : `${aired}`;
    }
    return total > 0 ? `${total}` : null;
  }, [anime.nextAiringEpisode, anime.totalEpisodes]);

  const airedCount = useMemo(() => {
    const total = Math.floor(Number(anime.totalEpisodes) || 0);
    const next = anime.nextAiringEpisode;
    if (next?.airingAt && next.airingAt > Math.floor(Date.now() / 1000)) {
      return Math.max((next.episode ?? 1) - 1, 0);
    }
    return total;
  }, [anime.totalEpisodes, anime.nextAiringEpisode]);

  const rootRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!anime.id) return;
    const id = String(anime.id);
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      void ensureTrackCounts(id, ANIRAKU_API_BASE);
      return;
    }
    let fired = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!fired && entries.some((entry) => entry.isIntersecting)) {
          fired = true;
          io.disconnect();
          void ensureTrackCounts(id, ANIRAKU_API_BASE);
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [anime.id]);

  const trackCounts: TrackCounts | null = useTrackCounts(String(anime.id));
  const subCount =
    trackCounts && !trackCounts.missing
      ? Math.max(trackCounts.sub, airedCount)
      : airedCount;
  const dubCount = trackCounts ? trackCounts.dub : 0;

  const detailHref = infoPathFor(anime);
  const watchHref = watchPathFor(anime, 1);

  return (
    <article ref={rootRef} className='animeCard'>
      <div className='animeCardPosterWrap'>
        <Link to={detailHref} aria-label={displayTitle}>
          {!imgFailed && anime.image ? (
            <img
              src={anime.image}
              alt={displayTitle}
              className='animeCardPoster'
              loading='lazy'
              decoding='async'
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'grid',
                placeItems: 'center',
                padding: '0.75rem',
                textAlign: 'center',
                fontSize: '0.78rem',
                color: 'var(--global-text-muted)',
                background: 'var(--global-tertiary-bg)',
              }}
            >
              {displayTitle}
            </div>
          )}
        </Link>

        <div className='animeCardTopBadges'>
          {typeof rank === 'number' ? (
            <span className='animeCardBadge animeCardBadge--rank'>
              #{rank}
            </span>
          ) : score ? (
            <span className='animeCardBadge'>
              <LuStar size={11} style={{ color: '#FBBF24' }} />
              {score}%
            </span>
          ) : (
            <span />
          )}

          {currentEpisode && (
            <span className='animeCardBadge'>EP {currentEpisode}</span>
          )}
        </div>

        {(subCount > 0 || dubCount > 0) && (
          <div className='animeCardBottomBadges'>
            {subCount > 0 && (
              <span className='animeCardBadge animeCardBadge--sub'>
                <LuCaptions size={11} />
                {subCount}
              </span>
            )}
            {dubCount > 0 && (
              <span className='animeCardBadge animeCardBadge--dub'>
                <LuMic size={11} />
                {dubCount}
              </span>
            )}
          </div>
        )}

        <div className='animeCardOverlay'>
          <div className='animeCardQuickActions'>
            <Link to={watchHref} className='animeCardQuickBtn animeCardQuickBtn--play'>
              <LuPlay size={12} />
              Watch
            </Link>
            <Link to={detailHref} className='animeCardQuickBtn animeCardQuickBtn--info'>
              <LuInfo size={12} />
              Details
            </Link>
          </div>
        </div>
      </div>

      <div className='animeCardBody'>
        <Link to={detailHref} className='animeCardTitle' title={displayTitle}>
          {displayTitle}
        </Link>
        <div className='animeCardMeta'>
          {format && <span>{format}</span>}
          {format && year && <span aria-hidden='true'>•</span>}
          {year && <span>{year}</span>}
          {typeof rank === 'number' && score && (
            <>
              <span aria-hidden='true'>•</span>
              <span>{score}%</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export default memo(CardItem);
