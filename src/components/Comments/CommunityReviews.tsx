import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { FaRegStar } from 'react-icons/fa';
import { LuMessageSquareText } from 'react-icons/lu';
import { anilistQuery } from '../../hooks/useApi';
import { getAvatarInitials } from '../../lib/authUiState';
import CommentSkeleton from './CommentSkeleton';

export interface AniListReview {
  id: number;
  summary: string;
  score: number;
  createdAt: number;
  author: string;
}

const REVIEWS_QUERY = `
  query ($id: Int) {
    Media(id: $id, type: ANIME) {
      reviews(page: 1, perPage: 6, sort: [RATING_DESC, CREATED_AT_DESC]) {
        nodes {
          id
          summary
          score
          createdAt
          user {
            name
          }
        }
      }
    }
  }
`;

export function formatReviewDate(unixSeconds: number): string {
  if (!Number.isFinite(unixSeconds) || unixSeconds <= 0) return '';
  const diffSec = Math.max(0, Math.floor(Date.now() / 1000 - unixSeconds));
  if (diffSec < 60) return 'just now';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

export async function fetchCommunityReviews(
  animeId: string | number,
): Promise<AniListReview[]> {
  const numericId = Number(animeId);
  if (!Number.isFinite(numericId) || numericId <= 0) return [];
  const data = await anilistQuery(
    REVIEWS_QUERY,
    { id: numericId },
    'low',
    true,
  );
  const nodes = (data as { Media?: { reviews?: { nodes?: unknown[] } } })?.Media
    ?.reviews?.nodes;
  if (!Array.isArray(nodes)) return [];

  return nodes
    .filter(
      (n): n is {
        id?: number;
        summary?: string;
        score?: number;
        createdAt?: number;
        user?: { name?: string };
      } => Boolean(n && typeof n === 'object'),
    )
    .map((n) => ({
      id: Number(n.id ?? 0),
      summary: String(n.summary ?? '').trim(),
      score: Number(n.score ?? 0),
      createdAt: Number(n.createdAt ?? 0),
      author: String(n.user?.name ?? '').trim() || 'Anime Fan',
    }))
    .filter((r) => r.id > 0 && r.summary.length > 0);
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.15rem;
  border-radius: var(--global-border-radius, 14px);
  background: var(--global-div, #0d1726);
  border: 1px solid var(--global-border-color, rgba(255, 255, 255, 0.1));
  color: var(--global-text, #f5f5fa);
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 1.08rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 0.84rem;
  color: var(--global-text-muted, #9cafc1);
`;

const ReviewList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ReviewCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  background: rgba(13, 23, 38, 0.55);
  border: 1px solid var(--global-border-color, rgba(255, 255, 255, 0.08));
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  flex-wrap: wrap;
`;

const AuthorRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
`;

const AvatarBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: linear-gradient(135deg, #7cb3e1, #2563eb);
  color: #080e18;
  font-size: 0.7rem;
  font-weight: 800;
  flex-shrink: 0;
`;

const AuthorName = styled.span`
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--global-text, #f5f5fa);
`;

const DateText = styled.span`
  font-size: 0.75rem;
  color: var(--global-text-muted, #9cafc1);
`;

const ScoreBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
  background: rgba(124, 179, 225, 0.14);
  color: #7cb3e1;
  font-size: 0.76rem;
  font-weight: 700;
`;

const SummaryText = styled.p`
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--global-text-muted-strong, #e2e8f0);
`;

const EmptyBox = styled.div`
  padding: 1rem;
  border-radius: 10px;
  text-align: center;
  background: rgba(8, 14, 24, 0.5);
  border: 1px solid var(--global-border-color, rgba(255, 255, 255, 0.08));
  color: var(--global-text-muted, #9cafc1);
  font-size: 0.85rem;
`;

export interface CommunityReviewsProps {
  animeId: string | number;
}

export const CommunityReviews: React.FC<CommunityReviewsProps> = ({
  animeId,
}) => {
  const [reviews, setReviews] = useState<AniListReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFailed(false);
    void fetchCommunityReviews(animeId)
      .then((list) => {
        if (!cancelled) setReviews(list);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [animeId]);

  if (!loading && (failed || reviews.length === 0)) {
    return (
      <Wrapper aria-label='Community Reviews'>
        <Header>
          <TitleRow>
            <LuMessageSquareText
              size={18}
              style={{ color: '#7cb3e1' }}
              aria-hidden='true'
            />
            <span>Community Reviews</span>
          </TitleRow>
          <Subtitle>What anime fans are saying</Subtitle>
        </Header>
        <EmptyBox>No community reviews available for this title yet.</EmptyBox>
      </Wrapper>
    );
  }

  return (
    <Wrapper aria-label='Community Reviews'>
      <Header>
        <TitleRow>
          <LuMessageSquareText
            size={18}
            style={{ color: '#7cb3e1' }}
            aria-hidden='true'
          />
          <span>Community Reviews</span>
        </TitleRow>
        <Subtitle>What anime fans are saying</Subtitle>
      </Header>

      {loading ? (
        <CommentSkeleton count={2} />
      ) : (
        <ReviewList>
          {reviews.map((review) => (
            <ReviewCard key={review.id}>
              <CardTop>
                <AuthorRow>
                  <AvatarBadge aria-hidden='true'>
                    {getAvatarInitials(review.author)}
                  </AvatarBadge>
                  <AuthorName>{review.author}</AuthorName>
                  {review.createdAt > 0 && (
                    <DateText>{formatReviewDate(review.createdAt)}</DateText>
                  )}
                </AuthorRow>
                {review.score > 0 && (
                  <ScoreBadge>
                    <FaRegStar size={11} aria-hidden='true' />
                    {review.score}/100
                  </ScoreBadge>
                )}
              </CardTop>
              <SummaryText>{review.summary}</SummaryText>
            </ReviewCard>
          ))}
        </ReviewList>
      )}
    </Wrapper>
  );
};

export default CommunityReviews;
