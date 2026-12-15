import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowRight, LuStar, LuTrophy } from 'react-icons/lu';
import type { Anime } from '../../hooks/animeInterface';
import { resolveDisplayTitle } from '../../lib/displayLanguage';
import { infoPathFor } from '../../utils/animePaths';
import './HomeSections.css';

interface Top20PanelProps {
  items: Anime[];
  loading: boolean;
  title?: string;
  headingId?: string;
  viewAllTo?: string;
  icon?: ReactNode;
}

export const Top20Panel = ({
  items,
  loading,
  title = 'Top 20 Best Anime',
  headingId = 'top-20-heading',
  viewAllTo = '/search?sort=SCORE_DESC',
  icon,
}: Top20PanelProps) => {
  const ranked = items.slice(0, 20);

  return (
    <aside className='top20Panel' aria-labelledby={headingId}>
      <div className='top20Header'>
        <div className='top20TitleWrap'>
          {icon ?? (
            <LuTrophy size={18} style={{ color: '#00c4ff' }} aria-hidden='true' />
          )}
          <h2 id={headingId} className='top20Heading'>
            {title}
          </h2>
        </div>
        <Link to={viewAllTo} className='top20ViewAll'>
          All
          <LuArrowRight size={13} />
        </Link>
      </div>

      <div className='top20List'>
        {loading
          ? Array.from({ length: 10 }, (_, idx) => (
              <div key={idx} className='top20SkeletonRow' />
            ))
          : ranked.map((anime, idx) => {
              const title = resolveDisplayTitle(anime.title);
              const score = anime.rating ? (anime.rating / 10).toFixed(1) : null;
              const rank = idx + 1;
              return (
                <Link
                  key={`${anime.id}-${idx}`}
                  to={infoPathFor(anime)}
                  className='top20Row'
                >
                  <span
                    className='top20Rank'
                    data-top3={rank <= 3}
                  >
                    {rank < 10 ? `0${rank}` : rank}
                  </span>
                  <img
                    src={anime.image}
                    alt={title}
                    className='top20Thumb'
                    loading='lazy'
                    decoding='async'
                  />
                  <div className='top20Info'>
                    <span className='top20Title'>{title}</span>
                    <span className='top20Meta'>
                      {anime.type || 'TV'}
                      {anime.releaseDate ? ` · ${anime.releaseDate}` : ''}
                      {anime.totalEpisodes ? ` · ${anime.totalEpisodes} ep` : ''}
                    </span>
                  </div>
                  {score && (
                    <span className='top20Score'>
                      <LuStar size={12} style={{ color: '#FBBF24' }} />
                      {score}
                    </span>
                  )}
                </Link>
              );
            })}
      </div>
    </aside>
  );
};

export default Top20Panel;
