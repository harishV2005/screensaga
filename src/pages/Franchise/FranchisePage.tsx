import { useMemo, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FRANCHISES, FRANCHISE_MAP } from '../../data/franchises';
import { getContentByFranchise } from '../../data/timelineContent';
import { FranchiseArtwork } from '../../components/FranchiseArtwork/FranchiseArtwork';
import { PosterArtwork } from '../../components/PosterArtwork/PosterArtwork';
import { FranchiseAmbient } from '../../components/FranchiseAmbient/FranchiseAmbient';
import type {
  AppRoute,
  ContentItem,
  FranchiseId,
  MediaType,
  ViewingOrderMode,
} from '../../types/cineverse';

interface FranchisePageProps {
  franchiseId: FranchiseId;
  initialTab?: 'timeline' | 'collection' | 'characters';
  initialContinuityId?: string;
  onNavigate: (route: AppRoute) => void;
}

type SortOption = 'release-asc' | 'release-desc' | 'alpha' | 'rating';

export function FranchisePage({
  franchiseId,
  initialTab = 'timeline',
  initialContinuityId,
  onNavigate,
}: FranchisePageProps) {
  const franchise = FRANCHISE_MAP.get(franchiseId) || FRANCHISES[0];
  const theme = franchise.theme;
  const allItems = useMemo(() => getContentByFranchise(franchise.id), [franchise.id]);

  const [activeTab, setActiveTab] = useState<'timeline' | 'collection' | 'characters'>(initialTab);
  const [viewingMode, setViewingMode] = useState<ViewingOrderMode>('chronological');
  const [selectedContinuity, setSelectedContinuity] = useState<string>(initialContinuityId || 'all');
  const [mediaFilter, setMediaFilter] = useState<MediaType | 'all'>('all');
  const [timelineQuery, setTimelineQuery] = useState('');
  const [expandedSeriesIds, setExpandedSeriesIds] = useState<Record<string, boolean>>({});
  const [sortBy, setSortBy] = useState<SortOption>('release-asc');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    setSelectedContinuity(initialContinuityId || 'all');
    setMediaFilter('all');
    setTimelineQuery('');
    setSelectedCharacterId(null);
  }, [franchiseId, initialTab, initialContinuityId]);

  const relatedFranchise = franchise.relatedFranchiseId
    ? FRANCHISE_MAP.get(franchise.relatedFranchiseId)
    : undefined;

  const availableMediaTypes = useMemo(() => {
    const types = new Set(allItems.map((i) => i.mediaType));
    return Array.from(types);
  }, [allItems]);

  const sortedTimelineItems = useMemo(() => {
    const q = timelineQuery.trim().toLowerCase();
    const filtered = allItems.filter((item) => {
      const contMatch = selectedContinuity === 'all' || item.continuityId === selectedContinuity;
      const typeMatch = mediaFilter === 'all' || item.mediaType === mediaFilter;
      const queryMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.overview.toLowerCase().includes(q) ||
        item.storyYear.toLowerCase().includes(q) ||
        item.cast.some((c) => c.name.toLowerCase().includes(q));
      return contMatch && typeMatch && queryMatch;
    });

    return [...filtered].sort((a, b) => {
      if (viewingMode === 'chronological') return a.chronologicalOrder - b.chronologicalOrder;
      if (viewingMode === 'release') return a.releaseOrder - b.releaseOrder;
      return a.recommendedOrder - b.recommendedOrder;
    });
  }, [allItems, selectedContinuity, mediaFilter, timelineQuery, viewingMode]);

  const sortedCollectionItems = useMemo(() => {
    const q = timelineQuery.trim().toLowerCase();
    const filtered = allItems.filter((item) => {
      const contMatch = selectedContinuity === 'all' || item.continuityId === selectedContinuity;
      const typeMatch = mediaFilter === 'all' || item.mediaType === mediaFilter;
      const queryMatch =
        !q || item.title.toLowerCase().includes(q) || item.genres.some((g) => g.toLowerCase().includes(q));
      return contMatch && typeMatch && queryMatch;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'release-asc') return a.releaseDate.localeCompare(b.releaseDate);
      if (sortBy === 'release-desc') return b.releaseDate.localeCompare(a.releaseDate);
      if (sortBy === 'alpha') return a.title.localeCompare(b.title);
      return (b.tmdbRating ?? 0) - (a.tmdbRating ?? 0);
    });
  }, [allItems, selectedContinuity, mediaFilter, timelineQuery, sortBy]);

  const actorDirectory = useMemo(() => {
    const map = new Map<
      string,
      { name: string; characters: Set<string>; items: ContentItem[] }
    >();
    allItems.forEach((item) => {
      item.cast.forEach((c) => {
        if (!map.has(c.name)) {
          map.set(c.name, { name: c.name, characters: new Set([c.character]), items: [item] });
        } else {
          const entry = map.get(c.name)!;
          entry.characters.add(c.character);
          if (!entry.items.some((existing) => existing.id === item.id)) {
            entry.items.push(item);
          }
        }
      });
    });
    return Array.from(map.values());
  }, [allItems]);

  const toggleSeriesExpand = (id: string) => {
    setExpandedSeriesIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const modeSummary =
    viewingMode === 'chronological'
      ? `Active View: Chronological Story Order (${franchise.eras[0]?.years || 'Earliest Era'} → Present)`
      : viewingMode === 'release'
      ? `Active View: Theatrical & Streaming Release Order (${franchise.firstReleaseYear} → ${franchise.latestEra})`
      : `Active View: Recommended First-Time Viewing Order (Spoiler-Aware)`;

  return (
    <div className={`${theme.surfaceBg} text-dark-on-surface transition-colors duration-300`}>
      {/* Breadcrumb & Back-to-Universe Bar */}
      <div className="border-b border-dark-outline-variant bg-dark-surface-container-lowest/90">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-dark-on-surface-variant">
            <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:underline cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => onNavigate({ page: 'universes' })} className="hover:underline cursor-pointer">
              Universes
            </button>
            <span aria-hidden="true">/</span>
            <span className={theme.primaryText}>{franchise.name}</span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'universes' })}
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to All Universes</span>
          </button>
        </div>
      </div>

      {/* Franchise Introduction Hero */}
      <section className={`relative overflow-hidden border-b ${theme.borderAccent} bg-dark-surface-container-lowest`}>
        <FranchiseArtwork
          franchise={franchise}
          className="absolute inset-0 w-full h-full opacity-75"
          imageClassName="w-full h-full object-cover object-center"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${theme.heroGradient}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* Franchise-specific animated visual atmosphere */}
        <FranchiseAmbient franchiseId={franchise.id} />

        <div className="relative max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
          <motion.div
            key={franchise.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl flex flex-col gap-gutter-md"
          >
            <div className={`inline-flex items-center gap-gutter-sm self-start px-gutter-md py-gutter-xs rounded-sm ${theme.badgeBg}`}>
              <span className={`material-symbols-outlined text-title-md ${theme.badgeText}`} aria-hidden="true">
                {franchise.logoIcon}
              </span>
              <span className={`font-mono text-mono-sm uppercase tracking-widest ${theme.badgeText}`}>
                {franchise.tagline}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase">
              {franchise.name}
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
              {franchise.description}
            </p>

            {/* Key Franchise Metadata */}
            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs font-mono text-mono-md text-dark-on-surface tabular-nums">
              <div className="flex items-center gap-gutter-xs">
                <span className={theme.primaryText}>{franchise.movieCount}</span>
                <span className="text-dark-on-surface-variant">Movies</span>
                {franchise.seriesCount > 0 && (
                  <>
                    <span className="text-dark-on-surface-variant">·</span>
                    <span className={theme.primaryText}>{franchise.seriesCount}</span>
                    <span className="text-dark-on-surface-variant">Series</span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-gutter-xs">
                <span className="text-dark-on-surface-variant">First Release:</span>
                <span>{franchise.firstReleaseDate}</span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <span className="text-dark-on-surface-variant">Latest Era:</span>
                <span>{franchise.latestEra}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('timeline');
                  setTimeout(() => scrollToSection('franchise-workspace'), 50);
                }}
                className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded font-label text-label-lg uppercase tracking-wider transition-opacity cursor-pointer ${theme.primaryAccent}`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  timeline
                </span>
                <span>Explore Timeline</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('collection');
                  setTimeout(() => scrollToSection('franchise-workspace'), 50);
                }}
                className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded border bg-dark-surface-container/90 font-label text-label-lg uppercase tracking-wider cursor-pointer ${theme.secondaryAccent}`}
              >
                <span>Explore Collection</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Universe Overview & Related Continuity */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl border-b border-dark-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
          <div className={`lg:col-span-2 p-gutter-lg rounded-md ${theme.cardBg} border border-dark-outline-variant flex flex-col gap-gutter-sm`}>
            <h2 className="font-headline text-title-lg text-dark-on-surface">
              About the Universe &amp; Major Sagas
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {franchise.aboutExtended}
            </p>
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm border-t border-dark-outline-variant">
              {franchise.eras.map((era) => (
                <span key={era.id} className="font-mono text-mono-sm text-dark-on-surface-variant">
                  <strong className={theme.primaryText}>{era.label}</strong> ({era.years})
                </span>
              ))}
            </div>
          </div>

          {relatedFranchise ? (
            <div className={`p-gutter-lg rounded-md ${theme.cardBg} border ${theme.borderAccent} flex flex-col justify-between gap-gutter-sm`}>
              <div>
                <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>
                  Related Multiverse Continuity
                </span>
                <h3 className="font-headline text-title-lg text-dark-on-surface mt-gutter-xs">
                  {franchise.relatedTitle}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs">
                  {franchise.relatedDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'franchise', franchiseId: relatedFranchise.id })}
                className={`text-left font-label text-label-sm uppercase tracking-wider hover:underline cursor-pointer ${theme.primaryText}`}
              >
                Inspect {relatedFranchise.shortName} Continuity →
              </button>
            </div>
          ) : (
            <div className={`p-gutter-lg rounded-md ${theme.cardBg} border ${theme.borderAccent} flex flex-col justify-between gap-gutter-sm`}>
              <div>
                <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>
                  Continuity Architecture
                </span>
                <h3 className="font-headline text-title-lg text-dark-on-surface mt-gutter-xs">
                  {franchise.continuities.length} Continuity Track{franchise.continuities.length > 1 ? 's' : ''}
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs">
                  {franchise.continuities.map((c) => c.name).join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('characters');
                  scrollToSection('franchise-workspace');
                }}
                className={`text-left font-label text-label-sm uppercase tracking-wider hover:underline cursor-pointer ${theme.primaryText}`}
              >
                Explore Cast &amp; Characters →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Main Franchise Workspace: Timeline / Movies & Series / Cast & Characters */}
      <section id="franchise-workspace" className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        {/* Sub-page Navigation Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className={`font-mono text-mono-sm uppercase tracking-widest ${theme.primaryText}`}>
              Interactive Viewing Guide
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface uppercase">
              {activeTab === 'timeline'
                ? 'THE COMPLETE STORY TIMELINE'
                : activeTab === 'collection'
                ? `${franchise.shortName} MOVIES & SERIES LIBRARY`
                : `${franchise.shortName} CAST & CHARACTERS`}
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              {activeTab === 'timeline'
                ? 'Explore every chapter in the correct viewing order.'
                : activeTab === 'collection'
                ? 'Filter, sort, and inspect every film, series, and special in this universe.'
                : 'Discover key characters, performers, and their appearances across the timeline.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Franchise Section"
            className="inline-flex flex-wrap gap-1 p-1 rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant self-start"
          >
            {[
              { id: 'timeline', label: 'Timeline' },
              { id: 'collection', label: 'Movies & Series' },
              { id: 'characters', label: 'Cast & Characters' },
            ].map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tabItem.id}
                onClick={() => setActiveTab(tabItem.id as typeof activeTab)}
                className={`px-gutter-md py-2 rounded font-label text-label-sm uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === tabItem.id
                    ? `${theme.tabActiveBg} ${theme.tabActiveText}`
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                {tabItem.label}
              </button>
            ))}
          </div>
        </div>

        {/* ===================== TAB 1: COMPLETE TIMELINE ===================== */}
        {activeTab === 'timeline' && (
          <>
            {/* 3-Mode Viewing Order Selector + Continuity & Media Filters */}
            <div className={`p-gutter-lg rounded-md ${theme.cardBg} border ${theme.borderAccent} flex flex-col gap-gutter-lg mb-gutter-xl`}>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
                <div
                  role="tablist"
                  aria-label="Viewing Order Mode"
                  className="inline-flex flex-wrap gap-gutter-xs p-gutter-xs rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant"
                >
                  {(
                    [
                      { mode: 'chronological', label: 'Chronological Order' },
                      { mode: 'release', label: 'Release Order' },
                      { mode: 'recommended', label: 'Recommended Order' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.mode}
                      type="button"
                      role="tab"
                      aria-selected={viewingMode === m.mode}
                      onClick={() => setViewingMode(m.mode)}
                      className={`px-gutter-lg py-gutter-sm rounded font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        viewingMode === m.mode
                          ? `${theme.tabActiveBg} ${theme.tabActiveText}`
                          : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setMediaFilter('all')}
                    className={`px-gutter-md py-gutter-xs rounded font-label text-label-sm uppercase whitespace-nowrap shrink-0 cursor-pointer ${
                      mediaFilter === 'all'
                        ? `${theme.pillActiveBg} ${theme.pillActiveText}`
                        : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    All
                  </button>
                  {availableMediaTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setMediaFilter(type)}
                      className={`px-gutter-md py-gutter-xs rounded font-label text-label-sm uppercase whitespace-nowrap shrink-0 cursor-pointer ${
                        mediaFilter === type
                          ? `${theme.pillActiveBg} ${theme.pillActiveText}`
                          : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Continuity Track Selector (when franchise has multiple distinct continuities) */}
              {franchise.continuities.length > 1 && (
                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-dark-outline-variant">
                  <span className="font-mono text-mono-sm uppercase text-dark-on-surface-variant mr-1">
                    Continuity Track:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedContinuity('all')}
                    className={`px-3 py-1 rounded-sm font-mono text-mono-sm border transition-colors cursor-pointer ${
                      selectedContinuity === 'all'
                        ? `${theme.badgeBg} ${theme.badgeText}`
                        : 'border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    All Tracks
                  </button>
                  {franchise.continuities.map((cont) => (
                    <button
                      key={cont.id}
                      type="button"
                      onClick={() => setSelectedContinuity(cont.id)}
                      className={`px-3 py-1 rounded-sm font-mono text-mono-sm border transition-colors cursor-pointer ${
                        selectedContinuity === cont.id
                          ? `${theme.badgeBg} ${theme.badgeText}`
                          : 'border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {cont.name} ({cont.canonStatus})
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
                <div className="flex items-center gap-gutter-sm flex-1 max-w-md px-gutter-md py-gutter-xs rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
                  <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden="true">
                    search
                  </span>
                  <input
                    type="search"
                    value={timelineQuery}
                    onChange={(e) => setTimelineQuery(e.target.value)}
                    placeholder={`Search within ${franchise.shortName} timeline...`}
                    className="w-full bg-transparent border-none focus:outline-none font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-gutter-md">
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                    Showing {sortedTimelineItems.length} of {allItems.length} Titles
                  </span>
                  <p className={`font-mono text-mono-sm ${theme.primaryText}`}>{modeSummary}</p>
                </div>
              </div>
            </div>

            {/* Vertical Cinematic Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-gutter-xl items-start">
              {/* Sticky Jump-to-Era Sidebar */}
              <aside className={`lg:sticky lg:top-24 p-gutter-lg rounded-md ${theme.cardBg} border border-dark-outline-variant flex flex-col gap-gutter-md`}>
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className={`font-label text-label-sm uppercase tracking-widest ${theme.primaryText}`}>
                    Jump to Era / Saga
                  </h3>
                  {franchise.eras.map((era, idx) => (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => scrollToSection(`timeline-era-${era.id}`)}
                      className={`text-left font-body text-body-md py-gutter-xs pl-gutter-sm border-l-2 transition-colors cursor-pointer ${
                        idx === 0
                          ? `text-dark-on-surface ${theme.borderAccent}`
                          : 'text-dark-on-surface-variant border-dark-outline-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {era.label} ({era.years})
                    </button>
                  ))}
                </div>

                <div className="pt-gutter-md border-t border-dark-outline-variant flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-dark-on-surface-variant">
                    Switch Universe Theme
                  </span>
                  <select
                    aria-label="Switch cinematic universe"
                    value={franchise.id}
                    onChange={(e) =>
                      onNavigate({ page: 'franchise', franchiseId: e.target.value as FranchiseId })
                    }
                    className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-2 font-body text-body-md text-dark-on-surface focus:outline-none focus:border-dark-primary"
                  >
                    {FRANCHISES.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>
              </aside>

              {/* Timeline Track */}
              <div className={`lg:col-span-3 relative pl-gutter-lg border-l-2 ${theme.borderAccent} flex flex-col gap-gutter-lg`}>
                {sortedTimelineItems.length === 0 ? (
                  <div className={`p-gutter-xl rounded-md ${theme.cardBg} border border-dark-outline-variant text-center`}>
                    <p className="font-headline text-title-lg text-dark-on-surface">
                      No timeline chapters match your filters
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedContinuity('all');
                        setMediaFilter('all');
                        setTimelineQuery('');
                      }}
                      className={`mt-gutter-md px-gutter-lg py-2 rounded font-label text-label-sm uppercase cursor-pointer ${theme.primaryAccent}`}
                    >
                      Reset Timeline Filters
                    </button>
                  </div>
                ) : (
                  (() => {
                    const seenEraIds = new Set<string>();
                    return sortedTimelineItems.map((item, idx) => {
                      const prevItem = idx > 0 ? sortedTimelineItems[idx - 1] : null;
                      const showEraDivider =
                        viewingMode === 'chronological' && (!prevItem || prevItem.era !== item.era);
                      const eraMeta = franchise.eras.find((e) => e.id === item.era);
                      const shouldAttachEraAnchor =
                        showEraDivider && eraMeta ? !seenEraIds.has(eraMeta.id) : false;
                      if (shouldAttachEraAnchor && eraMeta) {
                        seenEraIds.add(eraMeta.id);
                      }
                      const continuityMeta = franchise.continuities.find(
                        (c) => c.id === item.continuityId
                      );
                      const isStandaloneChapter =
                        item.phase.toLowerCase().includes('standalone') ||
                        item.phase.toLowerCase().includes('spotlight');
                      const isExpanded = Boolean(expandedSeriesIds[item.id]);
                      const director = item.crew.find((c) => c.role === 'Director' || c.role === 'Creator');

                      return (
                        <div key={item.id} className="flex flex-col gap-gutter-md">
                          {showEraDivider && eraMeta && (
                            <div
                              id={shouldAttachEraAnchor ? `timeline-era-${eraMeta.id}` : undefined}
                              className="flex items-center gap-gutter-md pt-gutter-sm"
                            >
                              <span className={`px-gutter-md py-gutter-xs rounded-sm font-mono text-mono-sm uppercase tracking-wider ${theme.tabActiveBg} ${theme.tabActiveText}`}>
                                {eraMeta.label} · {eraMeta.years}
                              </span>
                            </div>
                          )}

                          <article
                            className={`p-gutter-lg rounded-md ${theme.cardBg} border border-dark-outline-variant hover:${theme.borderAccent} transition-colors flex flex-col md:flex-row gap-gutter-lg`}
                          >
                            {/* Sequence + Poster Column */}
                            <div className="flex md:flex-col items-center gap-gutter-md md:w-32 shrink-0">
                              <div className={`w-24 md:w-full rounded ${theme.cardElevatedBg} border ${theme.borderAccent} p-gutter-sm flex flex-col items-center justify-center text-center gap-1`}>
                                <span className={`font-mono text-headline-md tabular-nums ${theme.primaryText}`}>
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                                  {item.storyYear}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => onNavigate({ page: 'title', contentId: item.id })}
                                className="group w-20 aspect-[2/3] md:w-full shrink-0 cursor-pointer"
                                aria-label={`Open ${item.title} details`}
                              >
                                <PosterArtwork
                                  item={item}
                                  franchise={franchise}
                                  size="sm"
                                  className="w-full h-full"
                                />
                              </button>
                            </div>

                            {/* Content Details */}
                            <div className="flex-1 flex flex-col gap-gutter-sm min-w-0">
                              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                                <div className="flex flex-wrap items-center gap-gutter-sm">
                                  <span className="px-gutter-sm py-0.5 rounded-sm bg-dark-surface-container-high border border-dark-outline-variant font-label text-label-sm uppercase text-dark-on-surface">
                                    {item.mediaType}
                                  </span>
                                  <span className={`px-gutter-sm py-0.5 rounded-sm font-mono text-mono-sm ${theme.badgeBg} ${theme.badgeText}`}>
                                    {continuityMeta?.name || item.canonStatus}
                                  </span>
                                  {isStandaloneChapter && (
                                    <span className="px-gutter-sm py-0.5 rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface">
                                      Standalone Chapter
                                    </span>
                                  )}
                                  {item.isOptional && (
                                    <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                                      Optional Chapter
                                    </span>
                                  )}
                                </div>
                                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                                  {item.phase} · Released {item.releaseDate} · {item.runtime}
                                </span>
                              </div>

                            <h3 className="font-headline text-title-lg text-dark-on-surface">
                              <button
                                type="button"
                                onClick={() => onNavigate({ page: 'title', contentId: item.id })}
                                className="text-left hover:underline cursor-pointer"
                              >
                                {item.title}
                              </button>
                            </h3>

                            <p className="font-body text-body-md text-dark-on-surface-variant line-clamp-2">
                              {item.overview}
                            </p>

                            <p className="font-body text-body-md text-dark-on-surface/80 bg-dark-surface-container-lowest/60 px-3 py-2 rounded border border-dark-outline-variant/60">
                              <span className={`font-mono text-mono-sm uppercase mr-2 ${theme.primaryText}`}>
                                Order Note:
                              </span>
                              {item.viewingNotes[viewingMode]}
                            </p>

                            {/* Expandable TV Season & Episode Breakdown */}
                            {item.seasons && item.seasons.length > 0 && (
                              <div className="pt-1">
                                <button
                                  type="button"
                                  onClick={() => toggleSeriesExpand(item.id)}
                                  className={`inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase cursor-pointer ${theme.primaryText}`}
                                >
                                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                                    {isExpanded ? 'expand_less' : 'expand_more'}
                                  </span>
                                  <span>
                                    {isExpanded
                                      ? 'Hide Season Breakdown'
                                      : `Expand ${item.seasons.length} Season${item.seasons.length > 1 ? 's' : ''} & Key Episodes`}
                                  </span>
                                </button>

                                {isExpanded && (
                                  <div className="mt-gutter-sm flex flex-col gap-gutter-sm p-gutter-md rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
                                    {item.seasons.map((season) => (
                                      <div key={season.seasonNumber} className="flex flex-col gap-1.5">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                          <span className="font-title text-title-md text-dark-on-surface">
                                            {season.title} ({season.episodeCount} Episodes)
                                          </span>
                                          <span className={`font-mono text-mono-sm ${theme.primaryText}`}>
                                            {season.storyPlacement}
                                          </span>
                                        </div>
                                        <p className="font-body text-body-md text-dark-on-surface-variant">
                                          {season.overview}
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                                          {season.episodes.map((ep) => (
                                            <div
                                              key={ep.episodeNumber}
                                              className="p-2 rounded bg-dark-surface-container border border-dark-outline-variant/70 text-xs"
                                            >
                                              <div className="font-mono text-dark-on-surface-variant tabular-nums">
                                                E{String(ep.episodeNumber).padStart(2, '0')} · {ep.runtime}
                                              </div>
                                              <div className="font-title font-semibold text-dark-on-surface">
                                                {ep.title}
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant mt-auto">
                              <div className="flex flex-wrap items-center gap-gutter-md font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                                {item.tmdbRating && (
                                  <span className={theme.primaryText}>
                                    TMDB {item.tmdbRating.toFixed(1)} / 10
                                  </span>
                                )}
                                {director && (
                                  <span>
                                    {director.role === 'Creator' ? 'Creator' : 'Dir.'} {director.name}
                                  </span>
                                )}
                                <span className="truncate max-w-xs">
                                  {item.cast.slice(0, 2).map((c) => c.name).join(', ')}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => onNavigate({ page: 'title', contentId: item.id })}
                                className={`font-label text-label-sm uppercase tracking-wider hover:underline cursor-pointer ${theme.primaryText}`}
                              >
                                View Details →
                              </button>
                            </div>
                          </div>
                        </article>
                      </div>
                      );
                    });
                  })()
                )}
              </div>
            </div>
          </>
        )}

        {/* ===================== TAB 2: MOVIES & SERIES LIBRARY ===================== */}
        {activeTab === 'collection' && (
          <div className="flex flex-col gap-gutter-xl">
            <div className={`p-gutter-lg rounded-md ${theme.cardBg} border ${theme.borderAccent} flex flex-col gap-gutter-md`}>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setMediaFilter('all')}
                    className={`px-gutter-md py-1.5 rounded font-label text-label-sm uppercase whitespace-nowrap shrink-0 cursor-pointer ${
                      mediaFilter === 'all'
                        ? `${theme.pillActiveBg} ${theme.pillActiveText}`
                        : 'bg-dark-surface-container-high text-dark-on-surface-variant'
                    }`}
                  >
                    All ({allItems.length})
                  </button>
                  {availableMediaTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setMediaFilter(type)}
                      className={`px-gutter-md py-1.5 rounded font-label text-label-sm uppercase whitespace-nowrap shrink-0 cursor-pointer ${
                        mediaFilter === type
                          ? `${theme.pillActiveBg} ${theme.pillActiveText}`
                          : 'bg-dark-surface-container-high text-dark-on-surface-variant'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
                    <span className="material-symbols-outlined text-title-md text-dark-on-surface-variant" aria-hidden="true">
                      search
                    </span>
                    <input
                      type="search"
                      value={timelineQuery}
                      onChange={(e) => setTimelineQuery(e.target.value)}
                      placeholder="Filter library..."
                      className="bg-transparent border-none focus:outline-none font-body text-body-md text-dark-on-surface"
                    />
                  </div>

                  <select
                    aria-label="Sort collection"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-3 py-1.5 font-body text-body-md text-dark-on-surface"
                  >
                    <option value="release-asc">Release Date (Oldest First)</option>
                    <option value="release-desc">Release Date (Newest First)</option>
                    <option value="alpha">Alphabetical (A–Z)</option>
                    <option value="rating">TMDB Rating (Highest)</option>
                  </select>
                </div>
              </div>

              {franchise.continuities.length > 1 && (
                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-dark-outline-variant">
                  <span className="font-mono text-mono-sm uppercase text-dark-on-surface-variant mr-1">
                    Continuity Track:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedContinuity('all')}
                    className={`px-3 py-1 rounded-sm font-mono text-mono-sm border transition-colors cursor-pointer ${
                      selectedContinuity === 'all'
                        ? `${theme.badgeBg} ${theme.badgeText}`
                        : 'border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    All Tracks ({allItems.length})
                  </button>
                  {franchise.continuities.map((cont) => (
                    <button
                      key={cont.id}
                      type="button"
                      onClick={() => setSelectedContinuity(cont.id)}
                      className={`px-3 py-1 rounded-sm font-mono text-mono-sm border transition-colors cursor-pointer ${
                        selectedContinuity === cont.id
                          ? `${theme.badgeBg} ${theme.badgeText}`
                          : 'border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {cont.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {sortedCollectionItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'title', contentId: item.id })}
                  className={`group text-left rounded-md ${theme.cardBg} border border-dark-outline-variant hover:${theme.borderAccent} transition-transform duration-200 hover:-translate-y-1 p-gutter-md flex flex-col gap-gutter-md cursor-pointer`}
                >
                  <div className="flex gap-gutter-md">
                    <PosterArtwork
                      item={item}
                      franchise={franchise}
                      size="sm"
                      className="w-24 h-36 shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>
                        {item.mediaType} · {item.releaseYear}
                      </span>
                      <h3 className="font-headline text-title-lg text-dark-on-surface line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant line-clamp-2 mt-1">
                        {item.overview}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                    <span>{item.runtime}</span>
                    {item.tmdbRating && (
                      <span className={theme.primaryText}>TMDB {item.tmdbRating.toFixed(1)}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ===================== TAB 3: CAST & CHARACTERS ===================== */}
        {activeTab === 'characters' && (
          <div className="flex flex-col gap-section">
            <div>
              <h3 className="font-headline text-headline-md text-dark-on-surface mb-gutter-lg">
                Iconic Characters
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {franchise.featuredCharacters.map((char) => {
                  const isFocused = selectedCharacterId === char.id;
                  const appearances = allItems.filter((item) => char.appearanceIds.includes(item.id));
                  return (
                    <div
                      key={char.id}
                      className={`p-gutter-lg rounded-md ${theme.cardBg} border ${
                        isFocused ? theme.borderAccent : 'border-dark-outline-variant'
                      } flex flex-col gap-gutter-sm`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>
                            Portrayed by {char.actor}
                          </span>
                          <h4 className="font-headline text-title-lg text-dark-on-surface mt-0.5">
                            {char.name}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedCharacterId(isFocused ? null : char.id)}
                          className="font-mono text-mono-sm uppercase text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
                        >
                          {isFocused ? 'Hide Appearances' : `${appearances.length} Appearances`}
                        </button>
                      </div>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {char.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-dark-outline-variant">
                        {appearances.map((appItem) => (
                          <button
                            key={appItem.id}
                            type="button"
                            onClick={() => onNavigate({ page: 'title', contentId: appItem.id })}
                            className={`px-2.5 py-1 rounded-sm font-mono text-mono-sm ${theme.badgeBg} ${theme.badgeText} hover:opacity-90 cursor-pointer`}
                          >
                            {appItem.title} →
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-headline text-headline-md text-dark-on-surface mb-gutter-lg">
                Cast &amp; Performers Across {franchise.shortName}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
                {actorDirectory.map((actor) => (
                  <div
                    key={actor.name}
                    className={`p-gutter-md rounded-md ${theme.cardBg} border border-dark-outline-variant flex flex-col gap-2`}
                  >
                    <div className="flex items-center gap-gutter-md">
                      <div className={`w-12 h-12 rounded-full ${theme.cardElevatedBg} border ${theme.borderAccent} flex items-center justify-center font-headline text-title-md ${theme.primaryText} shrink-0`}>
                        {actor.name
                          .split(' ')
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-title text-title-md text-dark-on-surface truncate">
                          {actor.name}
                        </h4>
                        <p className="font-body text-body-md text-dark-on-surface-variant truncate">
                          {Array.from(actor.characters).join(' / ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-dark-outline-variant">
                      {actor.items.map((appear) => (
                        <button
                          key={appear.id}
                          type="button"
                          onClick={() => onNavigate({ page: 'title', contentId: appear.id })}
                          className="font-mono text-mono-sm text-dark-on-surface-variant hover:text-dark-on-surface hover:underline cursor-pointer"
                        >
                          {appear.title} ({appear.releaseYear})
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
