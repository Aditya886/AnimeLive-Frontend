import type { Anime } from '../hooks/animeInterface';

export type HeroCategory = 'trending' | 'recent';

export interface FeaturedHeroItem extends Anime {
  heroCategory: HeroCategory;
}

const LAST_HERO_KEY = 'animelive:last-hero-ids';
const HERO_CACHE_KEY = 'animelive:hero-cache';
const DEFAULT_TARGET_COUNT = 7;

function hasUsableArtwork(anime: Anime): boolean {
  return Boolean(anime.cover || anime.bannerImage || anime.image);
}

function hasLandscapeArtwork(anime: Anime): boolean {
  return Boolean(anime.cover || anime.bannerImage);
}

function computeCandidateWeight(
  anime: Anime,
  category: HeroCategory,
  lastHeroIds: Set<string>,
): number {
  const popularity = Math.max(0, Number(anime.popularity) || 0);
  const rating = Math.max(0, Number(anime.rating) || 0);
  const currentYear = new Date().getFullYear();
  const releaseYear = Number(anime.releaseDate) || 0;

  // Normalize popularity (log scale so mega-hits don't crowd out fresh releases)
  const popScore = Math.log10(popularity + 10) * 14; // ~14 to ~85
  // Rating score (AniList 0..100 or 0..10 normalized)
  const normalizedRating = rating > 10 ? rating : rating * 10;
  const ratingScore = Math.max(40, normalizedRating) * 0.65;

  // Recency boost for 2024–present or currently releasing shows
  let recencyBoost = 0;
  if (anime.status?.toUpperCase() === 'RELEASING') recencyBoost += 20;
  if (releaseYear >= currentYear - 1) recencyBoost += 18;
  else if (releaseYear >= currentYear - 3) recencyBoost += 8;

  // Strong preference for landscape artwork in the full-width hero
  const artworkBoost = hasLandscapeArtwork(anime) ? 28 : 0;

  // Slight boost for recent category so fresh episodes compete fairly
  const categoryBoost = category === 'recent' ? 10 : 0;

  let weight = Math.max(
    1,
    popScore + ratingScore + recencyBoost + artworkBoost + categoryBoost,
  );

  // Deprioritize items shown in the immediately previous refresh to encourage variation
  if (lastHeroIds.has(String(anime.id))) {
    weight *= 0.28;
  }

  return weight;
}

function pickWeightedSample<T>(
  pool: Array<{ item: T; weight: number }>,
  count: number,
  rng: () => number,
): T[] {
  const remaining = [...pool];
  const selected: T[] = [];

  while (selected.length < count && remaining.length > 0) {
    const totalWeight = remaining.reduce((sum, entry) => sum + entry.weight, 0);
    if (totalWeight <= 0) {
      selected.push(remaining.shift()!.item);
      continue;
    }

    let roll = rng() * totalWeight;
    let chosenIndex = remaining.length - 1;
    for (let i = 0; i < remaining.length; i++) {
      roll -= remaining[i].weight;
      if (roll <= 0) {
        chosenIndex = i;
        break;
      }
    }

    const [picked] = remaining.splice(chosenIndex, 1);
    selected.push(picked.item);
  }

  return selected;
}

export function readLastHeroIds(): Set<string> {
  try {
    const raw = sessionStorage.getItem(LAST_HERO_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

export function writeLastHeroIds(items: FeaturedHeroItem[]): void {
  try {
    sessionStorage.setItem(
      LAST_HERO_KEY,
      JSON.stringify(items.map((item) => String(item.id))),
    );
  } catch {
    // storage unavailable
  }
}

export function readHeroCache(): FeaturedHeroItem[] {
  try {
    const raw = sessionStorage.getItem(HERO_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FeaturedHeroItem[]) : [];
  } catch {
    return [];
  }
}

export function writeHeroCache(items: FeaturedHeroItem[]): void {
  try {
    if (items.length > 0) {
      sessionStorage.setItem(HERO_CACHE_KEY, JSON.stringify(items));
    }
  } catch {
    // storage unavailable
  }
}

/**
 * Selects a balanced (50% trending/popular, 50% recent releases), deduplicated,
 * quality-weighted hero lineup of 5–8 anime, varying across refreshes.
 */
export function selectDynamicHeroAnime(
  trendingPool: Anime[],
  recentPool: Anime[],
  options: {
    targetCount?: number;
    lastHeroIds?: Set<string>;
    rng?: () => number;
  } = {},
): FeaturedHeroItem[] {
  const targetCount = Math.min(8, Math.max(5, options.targetCount ?? DEFAULT_TARGET_COUNT));
  const lastHeroIds = options.lastHeroIds ?? readLastHeroIds();
  const rng = options.rng ?? Math.random;

  const seenIds = new Set<string>();
  const trendingCandidates: Array<{ item: FeaturedHeroItem; weight: number }> = [];
  const recentCandidates: Array<{ item: FeaturedHeroItem; weight: number }> = [];

  for (const anime of recentPool) {
    const id = String(anime.id);
    if (!id || seenIds.has(id) || !hasUsableArtwork(anime)) continue;
    seenIds.add(id);
    recentCandidates.push({
      item: { ...anime, heroCategory: 'recent' },
      weight: computeCandidateWeight(anime, 'recent', lastHeroIds),
    });
  }

  for (const anime of trendingPool) {
    const id = String(anime.id);
    if (!id || seenIds.has(id) || !hasUsableArtwork(anime)) continue;
    seenIds.add(id);
    trendingCandidates.push({
      item: { ...anime, heroCategory: 'trending' },
      weight: computeCandidateWeight(anime, 'trending', lastHeroIds),
    });
  }

  const half = Math.floor(targetCount / 2);
  const trendingTarget = targetCount - half; // e.g., 4 of 7
  const recentTarget = half; // e.g., 3 of 7

  const pickedTrending = pickWeightedSample(trendingCandidates, trendingTarget, rng);
  const pickedRecent = pickWeightedSample(recentCandidates, recentTarget, rng);

  // Backfill if one category had fewer candidates
  const pickedIds = new Set(
    [...pickedTrending, ...pickedRecent].map((item) => String(item.id)),
  );
  const combined: FeaturedHeroItem[] = [];
  const maxLen = Math.max(pickedTrending.length, pickedRecent.length);
  for (let i = 0; i < maxLen; i++) {
    if (pickedTrending[i]) combined.push(pickedTrending[i]);
    if (pickedRecent[i]) combined.push(pickedRecent[i]);
  }

  if (combined.length < targetCount) {
    const leftovers = [...trendingCandidates, ...recentCandidates].filter(
      (entry) => !pickedIds.has(String(entry.item.id)),
    );
    const extra = pickWeightedSample(
      leftovers,
      targetCount - combined.length,
      rng,
    );
    combined.push(...extra);
  }

  return combined.slice(0, targetCount);
}
