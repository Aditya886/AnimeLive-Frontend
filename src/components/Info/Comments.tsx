import React from 'react';
import styled from 'styled-components';
import type { Anime } from '../../hooks/animeInterface';
import CommunityReviews from '../Comments/CommunityReviews';
import CommentSkeleton from '../Comments/CommentSkeleton';

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 0.5rem;
  margin-left: 2rem;
  @media (max-width: 950px) {
    margin-left: 0;
  }
`;

export interface InfoCommentsProps {
  media: Anime;
  loading?: boolean;
}

const InfoComments: React.FC<InfoCommentsProps> = ({ media, loading = false }) => {
  const numericId = Number(media?.id);
  const anilistId =
    media?.id != null && Number.isFinite(numericId) && numericId > 0
      ? String(numericId)
      : null;

  if (!loading && !anilistId) return null;

  return (
    <Section>
      {loading || !anilistId ? (
        <CommentSkeleton count={2} />
      ) : (
        <CommunityReviews animeId={anilistId} />
      )}
    </Section>
  );
};

export default InfoComments;
