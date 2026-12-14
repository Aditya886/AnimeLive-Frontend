import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import type { Anime } from '../../hooks/animeInterface';
import CardItem from '../Cards/CardItem';
import { SkeletonCard } from '../Skeletons/Skeletons';
import './HomeSections.css';

interface AnimeRailSectionProps {
  eyebrow: string;
  title: string;
  items: Anime[];
  loading: boolean;
  viewAllTo?: string;
  showRank?: boolean;
}

export const AnimeRailSection = ({
  eyebrow,
  title,
  items,
  loading,
  viewAllTo,
  showRank = false,
}: AnimeRailSectionProps) => {
  if (!loading && items.length === 0) return null;

  const headingId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <section aria-labelledby={headingId}>
      <div className='sectionHeader'>
        <div className='sectionTitleGroup'>
          <span className='sectionEyebrow'>{eyebrow}</span>
          <h2 id={headingId} className='sectionTitle'>
            {title}
          </h2>
        </div>
        {viewAllTo && (
          <Link to={viewAllTo} className='sectionViewAll'>
            View all
            <LuArrowRight size={14} />
          </Link>
        )}
      </div>

      <div className='horizontalRail'>
        {loading
          ? Array.from({ length: 8 }, (_, idx) => <SkeletonCard key={idx} />)
          : items.slice(0, 12).map((anime, idx) => (
              <CardItem
                key={`${anime.id}-${idx}`}
                anime={anime}
                rank={showRank ? idx + 1 : undefined}
              />
            ))}
      </div>
    </section>
  );
};

export default AnimeRailSection;
