import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { LuArrowRight } from 'react-icons/lu';
import './HomeSections.css';

const GENRES = [
  { label: 'Action', accent: '#00c4ff' },
  { label: 'Adventure', accent: '#53D6C7' },
  { label: 'Comedy', accent: '#FBBF24' },
  { label: 'Drama', accent: '#F472B6' },
  { label: 'Fantasy', accent: '#818CF8' },
  { label: 'Horror', accent: '#F87171' },
  { label: 'Mystery', accent: '#A78BFA' },
  { label: 'Romance', accent: '#FB7185' },
  { label: 'Sci-Fi', accent: '#38BDF8' },
  { label: 'Slice of Life', accent: '#34D399' },
  { label: 'Sports', accent: '#60A5FA' },
  { label: 'Supernatural', accent: '#C084FC' },
];

export const GenreSection = () => (
  <section id='genres' aria-labelledby='browse-genres-heading'>
    <div className='sectionHeader'>
      <div className='sectionTitleGroup'>
        <span className='sectionEyebrow'>Discovery</span>
        <h2 id='browse-genres-heading' className='sectionTitle'>
          Browse by Genre
        </h2>
      </div>
      <Link
        to='/search?sort=POPULARITY_DESC'
        className='sectionViewAll'
      >
        Explore all
        <LuArrowRight size={14} />
      </Link>
    </div>
    <div className='genreGrid'>
      {GENRES.map((genre) => (
        <Link
          key={genre.label}
          to={`/search?genres=${encodeURIComponent(genre.label)}&sort=POPULARITY_DESC`}
          className='genreCard'
          style={{ '--genre-accent': genre.accent } as CSSProperties}
        >
          <span>{genre.label}</span>
          <LuArrowRight size={15} style={{ opacity: 0.55 }} aria-hidden='true' />
        </Link>
      ))}
    </div>
  </section>
);

export default GenreSection;
