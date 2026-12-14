import React from 'react';
import styled from 'styled-components';
import CardItem from './CardItem';
import { Anime } from '../../hooks/animeInterface';

export const StyledCardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.25rem 0.95rem;
  width: 100%;
  padding: 0 0 2rem;
  margin-inline: auto;

  @media (min-width: 1680px) {
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.1rem 0.85rem;
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.9rem 0.65rem;
  }
`;

interface CardGridProps {
  animeData?: Anime[];
  animeList?: Anime[];
  hasNextPage?: boolean;
  onLoadMore?: () => void;
  children?: React.ReactNode;
  posterOnly?: boolean;
  showSummary?: boolean;
  showRank?: boolean;
}

const CardGrid: React.FC<CardGridProps> = ({
  animeData,
  animeList,
  children,
  posterOnly = false,
  showSummary = false,
  showRank = false,
}) => {
  const items = animeData ?? animeList ?? [];

  return (
    <StyledCardGrid>
      {items.map((anime, index) => (
        <CardItem
          key={`${anime.id}-${index}`}
          anime={anime}
          posterOnly={posterOnly}
          showSummary={showSummary}
          rank={showRank ? index + 1 : undefined}
        />
      ))}
      {children}
    </StyledCardGrid>
  );
};

export default CardGrid;
