import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  fetchTrendingAnime,
  fetchPopularAnime,
  fetchTopAnime,
  fetchUpcomingSeasons,
  fetchRecentEpisodes,
  fetchAdvancedSearch,
  type Anime,
  type Paging,
} from '../index';
import {
  readHeroCache,
  selectDynamicHeroAnime,
  writeHeroCache,
  writeLastHeroIds,
  type FeaturedHeroItem,
} from '../lib/featuredHero';
import { SkeletonSlide } from '../components/Skeletons/Skeletons';
import { EpisodeCard } from '../components/Home/EpisodeCard';
import FeaturedAnime from '../components/Home/FeaturedAnime';
import GenreSection from '../components/Home/GenreSection';
import CatalogueSection from '../components/Home/CatalogueSection';
import AnimeRailSection from '../components/Home/AnimeRailSection';
import Top20Panel from '../components/Home/Top20Panel';
import '../components/Home/HomeSections.css';
import { useSeo } from '../utils/seo';
import { filterAdult, useNsfw } from '../hooks/useNsfw';

const TAB_FETCHERS: Record<
  string,
  (page: number, perPage: number) => Promise<Paging>
> = {
  newest: async (page, perPage) => {
    try {
      return await fetchRecentEpisodes(page, perPage);
    } catch (e) {
      console.error('Newest failed, falling back to trending:', e);
      return fetchTrendingAnime(page, perPage);
    }
  },
  popular: (page, perPage) => fetchPopularAnime(page, perPage),
  topRated: (page, perPage) => fetchTopAnime(page, perPage),
  upcoming: (page, perPage) => fetchUpcomingSeasons(page, perPage),
};

const TAB_KEYS = ['newest', 'popular', 'topRated', 'upcoming'];
const TAB_TTL = 900000;

function deferNonCritical(work: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const ric = (
    window as unknown as {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
    }
  ).requestIdleCallback;
  if (ric) {
    const id = ric(work, { timeout: 2500 });
    return () => {
      try {
        (
          window as unknown as {
            clearIdleCallback?: (id: number) => void;
          }
        ).clearIdleCallback?.(id);
      } catch {
        // ignore
      }
    };
  }
  const id = window.setTimeout(work, 500);
  return () => window.clearTimeout(id);
}

const Home = () => {
  const perPage = window.innerWidth >= 1680 ? 14 : 12;
  const { nsfwEnabled } = useNsfw();

  const [activeTab, setActiveTab] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('home tab');
      if (saved) {
        const { tab, timestamp } = JSON.parse(saved);
        if (TAB_KEYS.includes(tab) && Date.now() - timestamp < TAB_TTL) {
          return tab;
        }
      }
    } catch {
      /* ignore corrupt entry */
    }
    return 'newest';
  });
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  const [tabAnime, setTabAnime] = useState<Anime[]>([]);
  const [tabLoading, setTabLoading] = useState(true);

  const [trending, setTrending] = useState<Anime[]>([]);
  const [trendingLoading, setTrendingLoading] = useState(true);

  const [latestEpisodes, setLatestEpisodes] = useState<Anime[]>([]);
  const [latestLoading, setLatestLoading] = useState(true);

  const [popular, setPopular] = useState<Anime[]>([]);
  const [popularLoading, setPopularLoading] = useState(true);

  const [heroSlides, setHeroSlides] = useState<FeaturedHeroItem[]>([]);
  const [heroLoading, setHeroLoading] = useState(true);

  const [movies, setMovies] = useState<Anime[]>([]);
  const [moviesLoading, setMoviesLoading] = useState(true);

  const [top20, setTop20] = useState<Anime[]>([]);
  const [top20Loading, setTop20Loading] = useState(true);

  // Dynamic Hero + Trending + Latest Episodes + Popular (single coordinated fetch)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [trendingRes, recentRes, popularRes] = await Promise.allSettled([
        fetchTrendingAnime(1, 16),
        fetchRecentEpisodes(1, 16),
        fetchPopularAnime(1, 12),
      ]);
      if (cancelled) return;

      const trendingRaw =
        trendingRes.status === 'fulfilled' ? trendingRes.value.results : [];
      const recentRaw =
        recentRes.status === 'fulfilled' ? recentRes.value.results : [];
      const popularRaw =
        popularRes.status === 'fulfilled' ? popularRes.value.results : [];

      setTrending(trendingRaw);
      setTrendingLoading(false);
      setLatestEpisodes(recentRaw);
      setLatestLoading(false);
      setPopular(popularRaw);
      setPopularLoading(false);

      const safeTrending = filterAdult(
        [...trendingRaw, ...popularRaw],
        nsfwEnabled,
      ) as Anime[];
      const safeRecent = filterAdult(recentRaw, nsfwEnabled) as Anime[];

      let selected = selectDynamicHeroAnime(safeTrending, safeRecent, {
        targetCount: 7,
      });

      if (selected.length === 0) {
        selected = readHeroCache();
      } else {
        writeLastHeroIds(selected);
        writeHeroCache(selected);
      }

      setHeroSlides(selected);
      setHeroLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [nsfwEnabled]);

  // Top 20 Best Anime (Right 30% Column)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchTopAnime(1, 20);
        if (!cancelled) setTop20(data.results);
      } catch {
        // handled silently
      } finally {
        if (!cancelled) setTop20Loading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Anime Movies (deferred)
  useEffect(() => {
    let cancelled = false;
    const cancelDeferred = deferNonCritical(() => {
      (async () => {
        try {
          const data = await fetchAdvancedSearch('', 1, 12, {
            format: 'MOVIE',
            sort: ['SCORE_DESC'],
          });
          if (!cancelled) setMovies(data.results);
        } catch {
          // handled silently
        } finally {
          if (!cancelled) setMoviesLoading(false);
        }
      })();
    });
    return () => {
      cancelled = true;
      cancelDeferred();
    };
  }, []);

  // Explore Catalogue Tabs (New Releases / Popular / Top Rated / Upcoming)
  useEffect(() => {
    let cancelled = false;
    setTabLoading(true);
    (async () => {
      try {
        const data = await TAB_FETCHERS[activeTab](page, perPage);
        if (cancelled) return;
        setTabAnime(data.results);
        setHasNextPage(data.hasNextPage);
      } catch {
        if (!cancelled) {
          setTabAnime([]);
          setHasNextPage(false);
        }
      } finally {
        if (!cancelled) setTabLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [activeTab, page, perPage]);

  useEffect(() => {
    localStorage.setItem(
      'home tab',
      JSON.stringify({ tab: activeTab, timestamp: Date.now() }),
    );
  }, [activeTab]);

  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab);
    setPage(1);
  }, []);

  useSeo({
    title: 'AnimeLive — Your Anime. Your World.',
    description:
      'Discover and explore anime, movies and series on AnimeLive.',
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'AnimeLive — Your Anime. Your World.',
      url: 'https://animlive.cc/',
      inLanguage: 'en-US',
      isPartOf: {
        '@type': 'WebSite',
        name: 'AnimeLive',
        url: 'https://animlive.cc',
      },
    },
  });

  const trendingList = useMemo(
    () => filterAdult(trending, nsfwEnabled),
    [trending, nsfwEnabled],
  );
  const latestList = useMemo(
    () => filterAdult(latestEpisodes, nsfwEnabled),
    [latestEpisodes, nsfwEnabled],
  );
  const tabList = useMemo(
    () => filterAdult(tabAnime, nsfwEnabled),
    [tabAnime, nsfwEnabled],
  );
  const popularList = useMemo(
    () => filterAdult(popular, nsfwEnabled),
    [popular, nsfwEnabled],
  );
  const moviesList = useMemo(
    () => filterAdult(movies, nsfwEnabled),
    [movies, nsfwEnabled],
  );
  const top20List = useMemo(
    () => filterAdult(top20, nsfwEnabled),
    [top20, nsfwEnabled],
  );

  return (
    <div className='homeContainer animFadeIn'>
      <h1 className='vh'>AnimeLive — Your Anime. Your World.</h1>

      {heroLoading ? (
        <SkeletonSlide />
      ) : (
        <FeaturedAnime data={heroSlides} />
      )}

      <div className='homeSplitLayout'>
        <div className='homeMainColumn'>
          {/* Continue Watching — renders only when watch history exists */}
          <EpisodeCard />

          <AnimeRailSection
            eyebrow='Most Watched'
            title='Trending Anime'
            items={trendingList}
            loading={trendingLoading}
            viewAllTo='/trending'
            showRank
          />

          <AnimeRailSection
            eyebrow='Fresh Drops'
            title='Latest Episodes'
            items={latestList}
            loading={latestLoading}
            viewAllTo='/schedule'
          />

          <CatalogueSection
            activeTab={activeTab}
            onTabChange={handleTabChange}
            page={page}
            onPageChange={setPage}
            hasNextPage={hasNextPage}
            loading={tabLoading}
            items={tabList}
            perPage={perPage}
          />

          <AnimeRailSection
            eyebrow='Fan Favorites'
            title='Popular Anime'
            items={popularList}
            loading={popularLoading}
            viewAllTo='/search?sort=POPULARITY_DESC'
          />

          <AnimeRailSection
            eyebrow='Feature Films'
            title='Anime Movies'
            items={moviesList}
            loading={moviesLoading}
            viewAllTo='/movies'
          />

          <GenreSection />

          <AnimeRailSection
            eyebrow='Curated Picks'
            title='Recommendations'
            items={top20List}
            loading={top20Loading}
            viewAllTo='/search?sort=SCORE_DESC'
          />
        </div>

        <div className='homeSideColumn'>
          <Top20Panel items={top20List} loading={top20Loading} />
        </div>
      </div>
    </div>
  );
};

export default Home;
