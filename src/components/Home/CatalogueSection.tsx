import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import type { Anime } from '../../hooks/animeInterface';
import CardGrid, { StyledCardGrid } from '../Cards/CardGrid';
import { SkeletonCard } from '../Skeletons/Skeletons';
import './HomeSections.css';

export interface CatalogueTabOption {
  key: string;
  label: string;
}

export const CATALOGUE_TABS: CatalogueTabOption[] = [
  { key: 'newest', label: 'Recently Added' },
  { key: 'popular', label: 'Popular' },
  { key: 'topRated', label: 'Top Rated' },
  { key: 'upcoming', label: 'Upcoming' },
];

interface CatalogueSectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  page: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
  loading: boolean;
  items: Anime[];
  perPage: number;
}

export const CatalogueSection = ({
  activeTab,
  onTabChange,
  page,
  onPageChange,
  hasNextPage,
  loading,
  items,
  perPage,
}: CatalogueSectionProps) => (
  <section aria-labelledby='explore-catalogue-heading'>
    <div className='sectionHeader' style={{ marginBottom: '0.75rem' }}>
      <div className='sectionTitleGroup'>
        <span className='sectionEyebrow'>Catalogue</span>
        <h2 id='explore-catalogue-heading' className='sectionTitle'>
          Explore Catalogue
        </h2>
      </div>
    </div>

    <div className='catalogueTabsRow'>
      <div className='catalogueTabList' role='tablist' aria-label='Catalogue categories'>
        {CATALOGUE_TABS.map((tab) => (
          <button
            key={tab.key}
            type='button'
            role='tab'
            aria-selected={activeTab === tab.key}
            data-active={activeTab === tab.key}
            className='catalogueTabBtn'
            onClick={() => onTabChange(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className='cataloguePager'>
        <button
          type='button'
          className='cataloguePageBtn'
          disabled={page <= 1 || loading}
          onClick={() => onPageChange(Math.max(1, page - 1))}
          aria-label='Previous page'
        >
          <LuChevronLeft size={16} />
        </button>
        <span
          style={{
            fontSize: '0.82rem',
            fontWeight: 600,
            color: 'var(--global-text-muted)',
            minWidth: '3.2rem',
            textAlign: 'center',
          }}
        >
          Page {page}
        </span>
        <button
          type='button'
          className='cataloguePageBtn'
          disabled={!hasNextPage || loading}
          onClick={() => onPageChange(page + 1)}
          aria-label='Next page'
        >
          <LuChevronRight size={16} />
        </button>
      </div>
    </div>

    {loading ? (
      <StyledCardGrid>
        {Array.from({ length: perPage }, (_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </StyledCardGrid>
    ) : items.length > 0 ? (
      <CardGrid animeData={items} posterOnly />
    ) : (
      <div
        style={{
          padding: '2.5rem 1rem',
          textAlign: 'center',
          borderRadius: 12,
          background: 'var(--global-card-bg)',
          border: '1px solid var(--global-border-color)',
          color: 'var(--global-text-muted)',
        }}
      >
        No titles found for this section right now.
      </div>
    )}
  </section>
);

export default CatalogueSection;
