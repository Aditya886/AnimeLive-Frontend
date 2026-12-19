import { useState, useEffect, useCallback, useMemo } from 'react';
import { LuFlame, LuStar } from 'react-icons/lu';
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
import { AdSenseBanner } from '../components/Ads/AdSenseBanner';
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

  const [weeklyOngoing, setWeeklyOngoing] = useState<Anime[]>([]);
  const [weeklyOngoingLoading, setWeeklyOngoingLoading] = useState(true);

  const [topRated20, setTopRated20] = useState<Anime[]>([]);
  const [topRated20Loading, setTopRated20Loading] = useState(true);

  const [completedSeries, setCompletedSeries] = useState<Anime[]>([]);
  const [completedLoading, setCompletedLoading] = useState(true);

  const [upcomingListRaw, setUpcomingListRaw] = useState<Anime[]>([]);
  const [upcomingLoading, setUpcomingLoading] = useState(true);

  const [actionAnime, setActionAnime] = useState<Anime[]>([]);
  const [actionLoading, setActionLoading] = useState(true);

  const [fantasyAnime, setFantasyAnime] = useState<Anime[]>([]);
  const [fantasyLoading, setFantasyLoading] = useState(true);

  const [romanceAnime, setRomanceAnime] = useState<Anime[]>([]);
  const [romanceLoading, setRomanceLoading] = useState(true);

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

  // Top 20 Best Anime, Weekly Ongoing 20 & Top Rated 20 (Right 30% Column)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [topRes, ongoingRes, ratedRes] = await Promise.allSettled([
        fetchTopAnime(1, 20),
        fetchAdvancedSearch('', 1, 20, {
          status: 'RELEASING',
          sort: ['TRENDING_DESC'],
        }),
        fetchAdvancedSearch('', 1, 20, {
          sort: ['SCORE_DESC'],
        }),
      ]);
      if (cancelled) return;
      if (topRes.status === 'fulfilled') setTop20(topRes.value.results);
      setTop20Loading(false);
      if (ongoingRes.status === 'fulfilled') {
        setWeeklyOngoing(ongoingRes.value.results);
      }
      setWeeklyOngoingLoading(false);
      if (ratedRes.status === 'fulfilled') {
        setTopRated20(ratedRes.value.results);
      }
      setTopRated20Loading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Anime Movies & extra left-column rails (deferred to balance with right 20-item panels)
  useEffect(() => {
    let cancelled = false;
    const cancelDeferred = deferNonCritical(() => {
      (async () => {
        const [moviesRes, completedRes, upcomingRes, actionRes, fantasyRes, romanceRes] =
          await Promise.allSettled([
            fetchAdvancedSearch('', 1, 12, {
              format: 'MOVIE',
              sort: ['SCORE_DESC'],
            }),
            fetchAdvancedSearch('', 1, 12, {
              status: 'FINISHED',
              format: 'TV',
              sort: ['POPULARITY_DESC'],
            }),
            fetchUpcomingSeasons(1, 12),
            fetchAdvancedSearch('', 1, 12, {
              genres: ['Action'],
              sort: ['POPULARITY_DESC'],
            }),
            fetchAdvancedSearch('', 1, 12, {
              genres: ['Fantasy'],
              sort: ['POPULARITY_DESC'],
            }),
            fetchAdvancedSearch('', 1, 12, {
              genres: ['Romance'],
              sort: ['POPULARITY_DESC'],
            }),
          ]);
        if (cancelled) return;
        if (moviesRes.status === 'fulfilled') setMovies(moviesRes.value.results);
        setMoviesLoading(false);
        if (completedRes.status === 'fulfilled') {
          setCompletedSeries(completedRes.value.results);
        }
        setCompletedLoading(false);
        if (upcomingRes.status === 'fulfilled') {
          setUpcomingListRaw(upcomingRes.value.results);
        }
        setUpcomingLoading(false);
        if (actionRes.status === 'fulfilled') {
          setActionAnime(actionRes.value.results);
        }
        setActionLoading(false);
        if (fantasyRes.status === 'fulfilled') {
          setFantasyAnime(fantasyRes.value.results);
        }
        setFantasyLoading(false);
        if (romanceRes.status === 'fulfilled') {
          setRomanceAnime(romanceRes.value.results);
        }
        setRomanceLoading(false);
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
    title: 'AnimeLive – Discover Anime, Explore Your World',
    ogTitle: 'AnimeLive – Your Anime. Your World.',
    description:
      'Your Anime. Your World. Discover trending anime, explore popular series, find your next favourite and follow the latest anime releases with AnimeLive.',
    ogDescription:
      'Discover trending anime, explore popular series and find your next favourite with AnimeLive.',
    image: 'https://animelive.cc/favicon.webp',
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'AnimeLive – Discover Anime, Explore Your World',
      url: 'https://animelive.cc/',
      inLanguage: 'en-US',
      isPartOf: {
        '@type': 'WebSite',
        name: 'AnimeLive',
        alternateName: 'AnimeLive',
        url: 'https://animelive.cc/',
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
  const weeklyOngoingList = useMemo(
    () => filterAdult(weeklyOngoing, nsfwEnabled),
    [weeklyOngoing, nsfwEnabled],
  );
  const topRated20List = useMemo(
    () => filterAdult(topRated20, nsfwEnabled),
    [topRated20, nsfwEnabled],
  );
  const completedList = useMemo(
    () => filterAdult(completedSeries, nsfwEnabled),
    [completedSeries, nsfwEnabled],
  );
  const upcomingList = useMemo(
    () => filterAdult(upcomingListRaw, nsfwEnabled),
    [upcomingListRaw, nsfwEnabled],
  );
  const actionList = useMemo(
    () => filterAdult(actionAnime, nsfwEnabled),
    [actionAnime, nsfwEnabled],
  );
  const fantasyList = useMemo(
    () => filterAdult(fantasyAnime, nsfwEnabled),
    [fantasyAnime, nsfwEnabled],
  );
  const romanceList = useMemo(
    () => filterAdult(romanceAnime, nsfwEnabled),
    [romanceAnime, nsfwEnabled],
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

          <AdSenseBanner placement='home' minHeight={110} />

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

          <AnimeRailSection
            eyebrow='On Air Now'
            title='Top Airing'
            items={weeklyOngoingList.slice(0, 12)}
            loading={weeklyOngoingLoading}
            viewAllTo='/search?status=RELEASING&sort=TRENDING_DESC'
          />

          <AnimeRailSection
            eyebrow='Binge Worthy'
            title='Completed Series'
            items={completedList}
            loading={completedLoading}
            viewAllTo='/search?status=FINISHED&format=TV&sort=POPULARITY_DESC'
          />

          <AnimeRailSection
            eyebrow='High Octane'
            title='Action Anime'
            items={actionList}
            loading={actionLoading}
            viewAllTo='/search?genre=Action'
          />

          <AnimeRailSection
            eyebrow='Other Worlds'
            title='Fantasy Anime'
            items={fantasyList}
            loading={fantasyLoading}
            viewAllTo='/search?genre=Fantasy'
          />

          <AnimeRailSection
            eyebrow='Heartfelt Stories'
            title='Romance Anime'
            items={romanceList}
            loading={romanceLoading}
            viewAllTo='/search?genre=Romance'
          />

          <AnimeRailSection
            eyebrow='Coming Soon'
            title='Upcoming Anime'
            items={upcomingList}
            loading={upcomingLoading}
            viewAllTo='/search?status=NOT_YET_RELEASED&sort=POPULARITY_DESC'
          />
        </div>

        <div className='homeSideColumn'>
          <Top20Panel items={top20List} loading={top20Loading} />
          <Top20Panel
            title='Weekly Ongoing 20'
            headingId='weekly-ongoing-20-heading'
            viewAllTo='/search?status=RELEASING&sort=TRENDING_DESC'
            icon={
              <LuFlame size={18} style={{ color: '#ff5c3d' }} aria-hidden='true' />
            }
            items={weeklyOngoingList}
            loading={weeklyOngoingLoading}
          />
          <Top20Panel
            title='Top Rated 20 Anime'
            headingId='top-rated-20-heading'
            viewAllTo='/search?sort=SCORE_DESC'
            icon={
              <LuStar size={18} style={{ color: '#FBBF24' }} aria-hidden='true' />
            }
            items={topRated20List}
            loading={topRated20Loading}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
