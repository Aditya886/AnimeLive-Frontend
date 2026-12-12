import { describe, expect, it } from 'vitest';
import type { Anime } from '../../hooks/animeInterface';
import { selectDynamicHeroAnime } from '../featuredHero';

function makeAnime(id: string, overrides: Partial<Anime> = {}): Anime {
  return {
    id,
    title: { english: `Anime ${id}`, romaji: `Anime ${id}` },
    malId: Number(id),
    trailer: null,
    image: `https://example.com/${id}.jpg`,
    cover: `https://example.com/${id}-wide.jpg`,
    bannerImage: `https://example.com/${id}-wide.jpg`,
    rating: 84,
    popularity: 50000,
    releaseDate: 2025,
    status: 'RELEASING',
    type: 'TV',
    genres: ['Action'],
    description: 'Sample description',
    totalEpisodes: 12,
    currentEpisode: 1,
    nextAiringEpisode: null,
    ...overrides,
  } as Anime;
}

describe('selectDynamicHeroAnime', () => {
  it('deduplicates across trending and recent pools and balances 50/50', () => {
    const trending = ['1', '2', '3', '4', '5', '6'].map((id) => makeAnime(id));
    const recent = ['3', '4', '7', '8', '9', '10'].map((id) => makeAnime(id));

    const result = selectDynamicHeroAnime(trending, recent, {
      targetCount: 6,
      lastHeroIds: new Set(),
      rng: () => 0.1,
    });

    expect(result).toHaveLength(6);
    const uniqueIds = new Set(result.map((a) => a.id));
    expect(uniqueIds.size).toBe(6);

    const recentCount = result.filter((a) => a.heroCategory === 'recent').length;
    const trendingCount = result.filter((a) => a.heroCategory === 'trending').length;
    expect(recentCount).toBe(3);
    expect(trendingCount).toBe(3);
  });

  it('backfills from the other category when one pool is insufficient', () => {
    const trending = ['1', '2', '3', '4', '5', '6'].map((id) => makeAnime(id));
    const recent = [makeAnime('99')];

    const result = selectDynamicHeroAnime(trending, recent, {
      targetCount: 6,
      lastHeroIds: new Set(),
      rng: () => 0.25,
    });

    expect(result).toHaveLength(6);
    expect(result.some((a) => a.id === '99' && a.heroCategory === 'recent')).toBe(true);
  });

  it('skips entries without any artwork', () => {
    const trending = [
      makeAnime('no-art', { image: '', cover: undefined, bannerImage: undefined }),
      makeAnime('1'),
      makeAnime('2'),
      makeAnime('3'),
      makeAnime('4'),
    ];
    const recent = [makeAnime('5'), makeAnime('6')];

    const result = selectDynamicHeroAnime(trending, recent, {
      targetCount: 5,
      lastHeroIds: new Set(),
      rng: () => 0.1,
    });

    expect(result.some((a) => a.id === 'no-art')).toBe(false);
    expect(result).toHaveLength(5);
  });
});
