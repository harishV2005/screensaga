import { useState, useMemo } from 'react';
import { FRANCHISES, FRANCHISE_MAP } from '../../data/franchises';
import { ResilientImage } from '../../components/ResilientImage/ResilientImage';
import { FranchiseArtwork } from '../../components/FranchiseArtwork/FranchiseArtwork';
import type { AppRoute, UniverseCategory } from '../../types/cineverse';

interface UniverseExplorerPageProps {
  initialCategory?: UniverseCategory | 'all';
  initialQuery?: string;
  onNavigate: (route: AppRoute) => void;
}

const CATEGORY_FILTERS: Array<{ id: UniverseCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'superhero', label: 'Superhero' },
  { id: 'fantasy', label: 'Fantasy' },
  { id: 'scifi', label: 'Science Fiction' },
  { id: 'action', label: 'Action' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'monsters', label: 'Monsters' },
];

export function UniverseExplorerPage({
  initialCategory = 'all',
  initialQuery = '',
  onNavigate,
}: UniverseExplorerPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<UniverseCategory | 'all'>(initialCategory);

  const bannerImage = FRANCHISE_MAP.get('star-wars')?.heroImage;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FRANCHISES.filter((f) => {
      const catMatch = activeCategory === 'all' || f.categories.includes(activeCategory);
      const textMatch =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.shortName.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.categoryLabel.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, activeCategory]);

  return (
    <div>
      {/* Banner Header */}
      <section className="relative overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container-lowest">
        <ResilientImage
          src={bannerImage}
          alt="Multiverse cosmic banner"
          fallbackGradient="from-[#0B1120] via-[#16130B] to-[#110E07]"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-surface/60 via-dark-surface/80 to-dark-surface" />
        <div className="relative max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
              13 Curated Cinematic Worlds
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface uppercase">
              EXPLORE THE MULTIVERSE
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Choose your universe. Discover its complete story.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Category Filters */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-gutter-xl pb-gutter-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="w-full lg:max-w-md flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container border border-dark-outline-variant focus-within:border-dark-primary"
          >
            <span className="material-symbols-outlined text-dark-on-surface-variant text-title-lg" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Filter franchises"
              placeholder="Filter universes by name or theme..."
              className="w-full bg-transparent border-none focus:outline-none font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant"
            />
          </form>

          <div role="tablist" aria-label="Franchise categories" className="flex flex-wrap items-center gap-gutter-sm">
            {CATEGORY_FILTERS.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13 Franchise Directory Grid */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pb-section">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filtered.map((franchise) => (
              <button
                key={franchise.id}
                type="button"
                onClick={() => onNavigate({ page: 'franchise', franchiseId: franchise.id })}
                className="group relative text-left rounded-md overflow-hidden border border-dark-outline-variant hover:border-dark-primary bg-dark-surface-container min-h-80 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <FranchiseArtwork
                  franchise={franchise}
                  className="absolute inset-0 w-full h-full"
                  imageClassName="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/75 to-dark-surface/15" />
                <div className="relative p-gutter-md flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-dark-surface/85 backdrop-blur-sm border border-dark-outline-variant/80">
                    <span
                      className="material-symbols-outlined text-title-md"
                      style={{ color: franchise.theme.accentHex }}
                      aria-hidden="true"
                    >
                      {franchise.logoIcon}
                    </span>
                    <span className="font-mono text-mono-sm uppercase tracking-wider text-dark-on-surface">
                      {franchise.shortName}
                    </span>
                  </span>
                </div>
                <div className="relative p-gutter-lg flex flex-col gap-gutter-xs">
                  <span
                    className="font-mono text-mono-sm uppercase"
                    style={{ color: franchise.theme.accentHex }}
                  >
                    {franchise.categoryLabel}
                  </span>
                  <h2 className="font-headline text-headline-md text-dark-on-surface">
                    {franchise.name}
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {franchise.description}
                  </p>
                  <span className="mt-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-dark-primary">
                    <span>Enter Universe</span>
                    <span className="material-symbols-outlined text-title-md transition-transform group-hover:translate-x-1" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-section text-center rounded-md border border-dark-outline-variant bg-dark-surface-container-low">
            <p className="font-headline text-title-lg text-dark-on-surface">No matching universes found</p>
            <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs">
              Clear the search query or switch back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-gutter-md px-gutter-lg py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-sm uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
