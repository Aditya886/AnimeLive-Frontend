import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide, useSwiperSlide } from 'swiper/react';
import type { Swiper as SwiperClass } from 'swiper';
import { Autoplay, EffectFade, Keyboard } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import { FaPlay, FaStar } from 'react-icons/fa6';
import { LuChevronLeft, LuChevronRight, LuInfo } from 'react-icons/lu';
import type { Anime } from '../../hooks/animeInterface';
import type { FeaturedHeroItem } from '../../lib/featuredHero';
import { resolveDisplayTitle } from '../../lib/displayLanguage';
import { useTitleLogo } from '../../lib/titleLogo';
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

function getHeroEyebrow(anime: Anime | FeaturedHeroItem): string {
  const type = String(anime.type || '').toUpperCase();
  if (type === 'MOVIE') return 'MOVIES · FEATURED FILM';
  if ('heroCategory' in anime && anime.heroCategory === 'recent') {
    return 'NEW RELEASE · FEATURED';
  }
  if (type === 'TV' || type === 'OVA' || type === 'ONA') {
    return `${type} · FEATURED SERIES`;
  }
  return 'TRENDING · FEATURED';
}

interface SlideContentProps {
  anime: Anime | FeaturedHeroItem;
  index: number;
}

const FeaturedSlideContent = ({ anime, index }: SlideContentProps) => {
  const slide = useSwiperSlide();
  const wantsLogo = index === 0 || !slide || slide.isActive || slide.isNext || slide.isPrev;
  const clearlogo = useTitleLogo(wantsLogo ? String(anime.id) : '');
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    setLogoFailed(false);
  }, [clearlogo]);

  const title = resolveDisplayTitle(anime.title);
  const showLogo = Boolean(clearlogo) && !logoFailed;
  const score = anime.rating ? Math.round(anime.rating * 10) : null;
  const year = anime.releaseDate || anime.startDate?.year || null;
  const genres = (anime.genres || []).slice(0, 2);

  return (
    <div className='cinematicContentWrap'>
      <div className='cinematicContent'>
        <span className='heroEyebrow'>{getHeroEyebrow(anime)}</span>

        {showLogo ? (
          <img
            src={clearlogo ?? undefined}
            alt={title}
            className='cinematicLogo'
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding='async'
            onError={() => setLogoFailed(true)}
          />
        ) : (
          <h2 className='cinematicTitle'>{title}</h2>
        )}

        {(score || year || genres.length > 0) && (
          <div className='heroMetaLine'>
            {score !== null && (
              <span className='heroMetaScore'>
                <FaStar size={12} aria-hidden='true' />
                <span>{score}</span>
              </span>
            )}
            {year && <span className='heroMetaYear'>{year}</span>}
            {genres.length > 0 && (
              <span className='heroMetaGenres'>{genres.join(' · ')}</span>
            )}
          </div>
        )}

        {anime.description && (
          <p className='cinematicDesc'>{stripHtml(anime.description)}</p>
        )}

        <div className='cinematicActions'>
          <Link
            to={watchPathFor(anime, 1)}
            className='heroBtnWatch'
            title={`Play ${title}`}
          >
            <FaPlay size={13} aria-hidden='true' />
            <span>Play</span>
          </Link>
          <Link
            to={infoPathFor(anime)}
            className='heroBtnDetails'
            aria-label={`More details for ${title}`}
            title={`Details: ${title}`}
          >
            <LuInfo size={18} aria-hidden='true' />
          </Link>
        </div>
      </div>
    </div>
  );
};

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
          const backdrop =
            anime.cover || anime.bannerImage || anime.image || '';

          return (
            <SwiperSlide key={`${anime.id}-${index}`} className='cinematicSlide'>
              <div
                className='cinematicBackdrop'
                style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
                role='img'
                aria-label={title}
              />
              <div className='cinematicGradientBottom' aria-hidden='true' />
              <div className='cinematicGradientRight' aria-hidden='true' />

              <FeaturedSlideContent anime={anime} index={index} />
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
