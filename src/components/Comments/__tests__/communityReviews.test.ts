import { beforeEach, describe, expect, it, vi } from 'vitest';

const anilistQueryMock = vi.fn();

vi.mock('../../../hooks/useApi', () => ({
  anilistQuery: (...args: unknown[]) => anilistQueryMock(...args),
}));

import {
  fetchCommunityReviews,
  formatReviewDate,
} from '../CommunityReviews';

describe('CommunityReviews (read-only)', () => {
  beforeEach(() => {
    anilistQueryMock.mockReset();
  });

  it('fetches and normalizes genuine AniList reviews without empty summaries', async () => {
    anilistQueryMock.mockResolvedValueOnce({
      Media: {
        reviews: {
          nodes: [
            {
              id: 101,
              summary: 'Great pacing and animation.',
              score: 88,
              createdAt: 1700000000,
              user: { name: 'ReviewerOne' },
            },
            {
              id: 102,
              summary: '   ',
              score: 50,
              createdAt: 1700000000,
              user: { name: 'EmptySummary' },
            },
          ],
        },
      },
    });

    const reviews = await fetchCommunityReviews(21);
    expect(anilistQueryMock).toHaveBeenCalledWith(
      expect.stringContaining('reviews('),
      { id: 21 },
      'low',
      true,
    );
    expect(reviews).toEqual([
      {
        id: 101,
        summary: 'Great pacing and animation.',
        score: 88,
        createdAt: 1700000000,
        author: 'ReviewerOne',
      },
    ]);
  });

  it('returns empty array for invalid anime IDs without querying', async () => {
    expect(await fetchCommunityReviews(0)).toEqual([]);
    expect(await fetchCommunityReviews('invalid')).toEqual([]);
    expect(anilistQueryMock).not.toHaveBeenCalled();
  });

  it('formats unix timestamps into relative strings', () => {
    const nowSec = Math.floor(Date.now() / 1000);
    expect(formatReviewDate(nowSec - 15)).toBe('just now');
    expect(formatReviewDate(nowSec - 300)).toBe('5m ago');
    expect(formatReviewDate(nowSec - 7200)).toBe('2h ago');
  });
});
