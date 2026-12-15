import { useMemo, useState } from 'react';
import { FRANCHISES, FRANCHISE_MAP } from '../../data/franchises';
import { ALL_CONTENT } from '../../data/timelineContent';
import { PosterArtwork } from '../../components/PosterArtwork/PosterArtwork';
import { FranchiseArtwork } from '../../components/FranchiseArtwork/FranchiseArtwork';
import type { AppRoute } from '../../types/cineverse';

interface SearchPageProps {
  initialQuery?: string;
  onNavigate: (route: AppRoute) => void;
}

type SearchTab = 'all' | 'franchises' | 'titles' | 'people';

export function SearchPage({ initialQuery = '', onNavigate }: SearchPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState<SearchTab>('all');

  const q = query.trim().toLowerCase();

  const matchingFranchises = useMemo(() => {
    if (!q) return FRANCHISES;
    return FRANCHISES.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.shortName.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
    );
  }, [q]);

  const matchingContent = useMemo(() => {
    if (!q) return ALL_CONTENT.slice(0, 12);
    return ALL_CONTENT.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.overview.toLowerCase().includes(q) ||
        item.genres.some((g) => g.toLowerCase().includes(q)) ||
        item.cast.some((c) => c.name.toLowerCase().includes(q) || c.character.toLowerCase().includes(q))
    );
  }, [q]);

  const matchingPeople = useMemo(() => {
    const map = new Map<
      string,
      { name: string; character: string; franchiseId: string; contentIds: string[]; title: string }
    >();
    ALL_CONTENT.forEach((item) => {
      item.cast.forEach((c) => {
        const key = `${c.name}__${item.franchiseId}`;
        if (!map.has(key)) {
          map.set(key, {
            name: c.name,
            character: c.character,
            franchiseId: item.franchiseId,
            contentIds: [item.id],
            title: item.title,
          });
        } else {
          const existing = map.get(key)!;
          if (!existing.contentIds.includes(item.id)) {
            existing.contentIds.push(item.id);
          }
        }
      });
    });

    const list = Array.from(map.values());
    if (!q) return list.slice(0, 12);
    return list.filter(
      (p) => p.name.toLowerCase().includes(q) || p.character.toLowerCase().includes(q)
    );
  }, [q]);

  const showFranchises = tab === 'all' || tab === 'franchises';
  const showTitles = tab === 'all' || tab === 'titles';
  const showPeople = tab === 'all' || tab === 'people';

  const totalCount =
    (showFranchises ? matchingFranchises.length : 0) +
    (showTitles ? matchingContent.length : 0) +
    (showPeople ? matchingPeople.length : 0);

  return (
    <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
      <div className="max-w-3xl flex flex-col gap-gutter-md mb-gutter-xl">
        <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
          Global Multiverse Index
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface uppercase">
          Search CINEVERSE
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface-variant">
          Search across all 13 cinematic universes, movies, television series, actors, and iconic characters.
        </p>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="mt-gutter-sm flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-dark-surface-container border border-dark-outline-variant focus-within:border-dark-primary"
        >
          <span className="material-symbols-outlined text-dark-primary text-title-lg" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by movie, series, franchise, actor, or character..."
            className="w-full bg-transparent border-none focus:outline-none font-body text-body-lg text-dark-on-surface placeholder:text-dark-on-surface-variant"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
            >
              Clear
            </button>
          )}
        </form>

        <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs" role="tablist">
          {[
            { id: 'all', label: 'All Results' },
            { id: 'franchises', label: `Universes (${matchingFranchises.length})` },
            { id: 'titles', label: `Movies & Series (${matchingContent.length})` },
            { id: 'people', label: `Cast & Characters (${matchingPeople.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id as SearchTab)}
              className={`px-gutter-md py-1.5 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-dark-primary text-dark-on-primary'
                  : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {totalCount === 0 ? (
        <div className="p-section text-center rounded-md border border-dark-outline-variant bg-dark-surface-container-low">
          <p className="font-headline text-title-lg text-dark-on-surface">
            No results found for “{query}”
          </p>
          <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs">
            Try searching for Iron Man, Star Wars, Loki, Hogwarts, Gandalf, or Daniel Craig.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-section">
          {showFranchises && matchingFranchises.length > 0 && (
            <section>
              <h2 className="font-headline text-headline-md text-dark-on-surface mb-gutter-lg">
                Cinematic Universes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                {matchingFranchises.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onNavigate({ page: 'franchise', franchiseId: f.id })}
                    className="group relative text-left rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container p-gutter-lg flex items-center gap-gutter-md hover:border-dark-primary transition-colors cursor-pointer"
                  >
                    <div className="relative w-16 h-16 rounded overflow-hidden shrink-0 border border-dark-outline-variant">
                      <FranchiseArtwork
                        franchise={f}
                        className="absolute inset-0 w-full h-full"
                        imageClassName="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-mono-sm text-dark-primary uppercase block">
                        {f.totalLabel} Titles
                      </span>
                      <h3 className="font-headline text-title-lg text-dark-on-surface truncate">
                        {f.name}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant truncate">
                        {f.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {showTitles && matchingContent.length > 0 && (
            <section>
              <h2 className="font-headline text-headline-md text-dark-on-surface mb-gutter-lg">
                Movies, Series &amp; Specials
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {matchingContent.map((item) => {
                  const franchise = FRANCHISE_MAP.get(item.franchiseId);
                  if (!franchise) return null;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate({ page: 'title', contentId: item.id })}
                      className="group text-left rounded-md border border-dark-outline-variant bg-dark-surface-container hover:border-dark-primary transition-colors p-gutter-md flex gap-gutter-md cursor-pointer"
                    >
                      <PosterArtwork
                        item={item}
                        franchise={franchise}
                        size="sm"
                        className="w-24 h-36 shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-gutter-xs">
                        <div>
                          <span className="font-mono text-mono-sm uppercase" style={{ color: franchise.theme.accentHex }}>
                            {franchise.shortName} · {item.mediaType}
                          </span>
                          <h3 className="font-headline text-title-md text-dark-on-surface line-clamp-2 mt-0.5">
                            {item.title}
                          </h3>
                          <p className="font-body text-body-md text-dark-on-surface-variant line-clamp-2 mt-1">
                            {item.overview}
                          </p>
                        </div>
                        <div className="flex items-center justify-between font-mono text-mono-sm text-dark-on-surface-variant tabular-nums pt-2 border-t border-dark-outline-variant">
                          <span>{item.releaseYear}</span>
                          {item.tmdbRating && (
                            <span className="text-dark-primary">TMDB {item.tmdbRating.toFixed(1)}</span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {showPeople && matchingPeople.length > 0 && (
            <section>
              <h2 className="font-headline text-headline-md text-dark-on-surface mb-gutter-lg">
                Cast &amp; Characters
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                {matchingPeople.map((person, idx) => {
                  const franchise = FRANCHISE_MAP.get(person.franchiseId as typeof FRANCHISES[number]['id']);
                  return (
                    <button
                      key={`${person.name}-${idx}`}
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: 'franchise',
                          franchiseId: (franchise?.id || 'mcu'),
                          tab: 'characters',
                        })
                      }
                      className="text-left p-gutter-md rounded-md bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors flex items-center gap-gutter-md cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-full bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center shrink-0 font-headline text-title-md text-dark-primary">
                        {person.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-dark-on-surface truncate">
                          {person.name}
                        </p>
                        <p className="font-body text-body-md text-dark-on-surface-variant truncate">
                          as {person.character}
                        </p>
                        <span className="font-mono text-mono-sm text-dark-primary">
                          {franchise?.shortName} · {person.contentIds.length} title{person.contentIds.length > 1 ? 's' : ''}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
