import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import { Autoplay, EffectFade, Keyboard } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import {
  LuChevronLeft,
  LuChevronRight,
  LuEye,
  LuFlame,
  LuInfo,
  LuPlay,
  LuStar,
} from 'react-icons/lu';
import type { Anime } from '../../hooks/animeInterface';
import type { FeaturedHeroItem } from '../../lib/featuredHero';
import { resolveDisplayTitle } from '../../lib/displayLanguage';
import { ensureTrackCounts, useTrackCounts } from '../../lib/audioTracks';
import { ANIRAKU_API_BASE } from '../../hooks/useApi';
import { infoPathFor, watchPathFor } from '../../utils/animePaths';
import './HomeSections.css';

interface FeaturedAnimeProps {
  data: Array<Anime | FeaturedHeroItem>;
}

function stripHtml(text?: string | null): string {
  return (text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatPopularity(count?: number | null): string | null {
  if (!count || count <= 0) return null;
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${Math.round(count / 1_000)}K`;
  return String(count);
}

function formatStatus(status?: string | null): string | null {
  if (!status) return null;
  const map: Record<string, string> = {
    RELEASING: 'Airing',
    FINISHED: 'Completed',
    NOT_YET_RELEASED: 'Upcoming',
    CANCELLED: 'Cancelled',
    HIATUS: 'Hiatus',
  };
  return map[status.toUpperCase()] || status;
}

function AudioSummary({ anime }: { anime: Anime }) {
  const id = String(anime.id);
  useEffect(() => {
    if (anime.id) void ensureTrackCounts(id, ANIRAKU_API_BASE);
  }, [anime.id, id]);
  const counts = useTrackCounts(id);
  const subCount = counts && !counts.missing ? counts.sub : 0;
  const dubCount = counts ? counts.dub : 0;

  if (!subCount && !dubCount) return null;
  return (
    <span className='heroMetaBadge'>
      {subCount > 0 ? 'JP Sub' : ''}
      {subCount > 0 && dubCount > 0 ? ' · ' : ''}
      {dubCount > 0 ? 'EN Dub' : ''}
    </span>
  );
}

export const FeaturedAnime = ({ data }: FeaturedAnimeProps) => {
  const slides = data.slice(0, 8);
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Preload the next slide's artwork for smooth transitions
  useEffect(() => {
    if (slides.length <= 1) return;
    const next = slides[(activeIndex + 1) % slides.length];
    const nextUrl = next?.cover || next?.bannerImage || next?.image;
    if (!nextUrl) return;
    const img = new Image();
    img.src = nextUrl;
  }, [activeIndex, slides]);

  if (slides.length === 0) return null;

  return (
    <section className='cinematicHero' aria-label='Featured anime'>
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard]}
        effect='fade'
        fadeEffect={{ crossFade: true }}
        loop={slides.length > 1}
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        keyboard={{ enabled: true }}
        onSwiper={(s) => {
          swiperRef.current = s;
        }}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
      >
        {slides.map((anime, index) => {
          const title = resolveDisplayTitle(anime.title);
          const altTitle =
            anime.title?.native && anime.title.native !== title
              ? anime.title.native
              : anime.title?.romaji && anime.title.romaji !== title
                ? anime.title.romaji
                : '';
          const score = anime.rating ? (anime.rating / 10).toFixed(1) : null;
          const backdrop =
            anime.cover || anime.bannerImage || anime.image || '';
          const pop = formatPopularity(anime.popularity);
          const status = formatStatus(anime.status);
          const genres = (anime.genres || []).slice(0, 3);

          return (
            <SwiperSlide key={`${anime.id}-${index}`} className='cinematicSlide'>
              <div className='cinematicBackdrop'
                style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
                role='img'
                aria-label={title}
              />
              <div className='cinematicGradientBottom' aria-hidden='true' />
              <div className='cinematicGradientRight' aria-hidden='true' />

              <div className='cinematicContentWrap'>
                <div className='cinematicContent'>
                  <div className='heroBadgeRow'>
                    <span className='heroTrendingBadge'>
                      <LuFlame size={13} />
                      {'heroCategory' in anime && anime.heroCategory === 'recent'
                        ? 'New Release'
                        : 'Trending'}
                    </span>
                    {pop && (
                      <span className='heroMetaBadge'>
                        <LuEye size={13} />
                        {pop}
                      </span>
                    )}
                    {anime.type && (
                      <span className='heroMetaBadge'>{anime.type}</span>
                    )}
                    {anime.releaseDate && (
                      <span className='heroMetaBadge'>{anime.releaseDate}</span>
                    )}
                    {status && (
                      <span className='heroMetaBadge heroMetaBadge--status'>
                        {status}
                      </span>
                    )}
                    <AudioSummary anime={anime} />
                  </div>

                  <h2 className='cinematicTitle'>{title}</h2>
                  {altTitle && <p className='cinematicAltTitle'>{altTitle}</p>}

                  {(genres.length > 0 || score) && (
                    <div className='heroSubMetaRow'>
                      {score && (
                        <span className='heroRatingChip'>
                          <LuStar size={14} style={{ color: '#FFD966' }} />
                          {score} / 10
                        </span>
                      )}
                      {genres.map((g) => (
                        <span key={g} className='heroGenreChip'>
                          {g}
                        </span>
                      ))}
                    </div>
                  )}

                  {anime.description && (
                    <p className='cinematicDesc'>
                      {stripHtml(anime.description)}
                    </p>
                  )}

                  <div className='cinematicActions'>
                    <Link
                      to={watchPathFor(anime, 1)}
                      className='heroBtnWatch'
                    >
                      <LuPlay size={16} />
                      Watch Now
                    </Link>
                    <Link
                      to={infoPathFor(anime)}
                      className='heroBtnDetails'
                    >
                      <LuInfo size={16} />
                      More Details
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {slides.length > 1 && (
        <>
          <button
            type='button'
            className='heroEdgeArrow heroEdgeArrow--prev'
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label='Previous featured anime'
          >
            <LuChevronLeft size={22} />
          </button>
          <button
            type='button'
            className='heroEdgeArrow heroEdgeArrow--next'
            onClick={() => swiperRef.current?.slideNext()}
            aria-label='Next featured anime'
          >
            <LuChevronRight size={22} />
          </button>

          <div className='cinematicDots' role='tablist' aria-label='Featured slides'>
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type='button'
                className='cinematicDot'
                data-active={idx === activeIndex}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-selected={idx === activeIndex}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default FeaturedAnime;
