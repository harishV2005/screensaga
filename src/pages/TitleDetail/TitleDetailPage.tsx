import { useEffect, useMemo, useState } from 'react';
import { CONTENT_MAP, getContentByFranchise } from '../../data/timelineContent';
import { FRANCHISES, FRANCHISE_MAP } from '../../data/franchises';
import { PosterArtwork } from '../../components/PosterArtwork/PosterArtwork';
import { ResilientImage } from '../../components/ResilientImage/ResilientImage';
import { FranchiseArtwork } from '../../components/FranchiseArtwork/FranchiseArtwork';
import { FranchiseAmbient } from '../../components/FranchiseAmbient/FranchiseAmbient';
import {
  fetchTmdbContentDetails,
  fetchTmdbSeasonEpisodes,
  type TmdbLiveDetails,
  type TmdbSeasonEpisode,
} from '../../services/tmdb/tmdbService';
import type { AppRoute } from '../../types/cineverse';

interface TitleDetailPageProps {
  contentId: string;
  onNavigate: (route: AppRoute) => void;
}

export function TitleDetailPage({ contentId, onNavigate }: TitleDetailPageProps) {
  const item = CONTENT_MAP.get(contentId) || Array.from(CONTENT_MAP.values())[0];
  const franchise = FRANCHISE_MAP.get(item.franchiseId) || FRANCHISES[0];
  const theme = franchise.theme;

  const [tmdbLive, setTmdbLive] = useState<TmdbLiveDetails | null>(null);
  const [loadingLive, setLoadingLive] = useState(false);
  const [selectedSeasonNum, setSelectedSeasonNum] = useState<number>(
    item.seasons?.[0]?.seasonNumber ?? 1
  );
  const [liveEpisodes, setLiveEpisodes] = useState<TmdbSeasonEpisode[] | null>(null);

  useEffect(() => {
    setSelectedSeasonNum(item.seasons?.[0]?.seasonNumber ?? 1);
    setLiveEpisodes(null);
    let cancelled = false;
    setLoadingLive(true);
    fetchTmdbContentDetails(item.tmdbId, item.tmdbMediaType).then((details) => {
      if (!cancelled) {
        setTmdbLive(details);
        setLoadingLive(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [item.id, item.tmdbId, item.tmdbMediaType, item.seasons]);

  useEffect(() => {
    if (item.tmdbMediaType !== 'tv' || !tmdbLive?.configured) return;
    let cancelled = false;
    fetchTmdbSeasonEpisodes(item.tmdbId, selectedSeasonNum).then((eps) => {
      if (!cancelled && eps) setLiveEpisodes(eps);
    });
    return () => {
      cancelled = true;
    };
  }, [item.tmdbId, item.tmdbMediaType, selectedSeasonNum, tmdbLive?.configured]);

  const franchiseItems = useMemo(() => getContentByFranchise(franchise.id), [franchise.id]);

  const chronoSorted = useMemo(
    () => [...franchiseItems].sort((a, b) => a.chronologicalOrder - b.chronologicalOrder),
    [franchiseItems]
  );

  const currentIdx = chronoSorted.findIndex((x) => x.id === item.id);
  const prevTitle = currentIdx > 0 ? chronoSorted[currentIdx - 1] : null;
  const nextTitle = currentIdx >= 0 && currentIdx < chronoSorted.length - 1 ? chronoSorted[currentIdx + 1] : null;

  const relatedItems = useMemo(
    () =>
      item.relatedIds
        .map((id) => CONTENT_MAP.get(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [item.relatedIds]
  );

  const continuity = franchise.continuities.find((c) => c.id === item.continuityId);

  const displayRating = tmdbLive?.voteAverage ?? item.tmdbRating;
  const displayVotes = tmdbLive?.voteCount ?? item.tmdbVoteCount;
  const displayOverview = tmdbLive?.overview || item.overview;
  const displayTagline = tmdbLive?.tagline || item.tagline;
  const displayRuntime =
    tmdbLive?.runtime && item.tmdbMediaType === 'movie'
      ? `${tmdbLive.runtime} min`
      : item.runtime;
  const displayGenres = tmdbLive?.genres?.length ? tmdbLive.genres : item.genres;
  const displayPoster = tmdbLive?.posterUrl;
  const displayCast = tmdbLive?.cast?.length
    ? tmdbLive.cast
    : item.cast.map((c) => ({ id: c.id, name: c.name, character: c.character, profileUrl: undefined }));

  const activeSeason = item.seasons?.find((s) => s.seasonNumber === selectedSeasonNum) || item.seasons?.[0];

  return (
    <div className={`${theme.surfaceBg} text-dark-on-surface`}>
      {/* Breadcrumb Bar */}
      <div className="border-b border-dark-outline-variant bg-dark-surface-container-lowest/90">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-dark-on-surface-variant">
            <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:underline cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'franchise', franchiseId: franchise.id })}
              className="hover:underline cursor-pointer"
            >
              {franchise.shortName}
            </button>
            <span aria-hidden="true">/</span>
            <span className={theme.primaryText}>{item.title}</span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'franchise', franchiseId: franchise.id, tab: 'timeline' })}
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to {franchise.shortName} Timeline</span>
          </button>
        </div>
      </div>

      {/* Movie / Series Hero */}
      <section className={`relative overflow-hidden border-b ${theme.borderAccent} bg-dark-surface-container-lowest`}>
        {tmdbLive?.backdropUrl ? (
          <ResilientImage
            src={tmdbLive.backdropUrl}
            alt={item.title}
            fallbackGradient={franchise.fallbackGradient}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        ) : (
          <FranchiseArtwork
            franchise={franchise}
            className="absolute inset-0 w-full h-full opacity-60"
            imageClassName="w-full h-full object-cover object-center"
          />
        )}
        <div className={`absolute inset-0 bg-gradient-to-r ${theme.heroGradient}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />
        <FranchiseAmbient franchiseId={franchise.id} />

        <div className="relative max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
          <div className="flex flex-col md:flex-row gap-gutter-xl items-start">
            <div className="w-48 md:w-64 aspect-[2/3] shrink-0 shadow-2xl">
              <PosterArtwork
                item={item}
                franchise={franchise}
                posterUrl={displayPoster}
                size="lg"
                className="w-full h-full"
              />
            </div>

            <div className="flex-1 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className={`px-gutter-sm py-0.5 rounded-sm font-mono text-mono-sm uppercase ${theme.badgeBg} ${theme.badgeText}`}>
                  {item.mediaType}
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                  {continuity?.name || item.canonStatus}
                </span>
                {item.ageRating && (
                  <span className="px-2 py-0.5 rounded-sm border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface">
                    {item.ageRating}
                  </span>
                )}
              </div>

              <h1 className="font-display text-display-md-mobile md:text-display-lg text-dark-on-surface uppercase">
                {item.title}
              </h1>

              {displayTagline && (
                <p className={`font-headline italic text-title-lg ${theme.primaryText}`}>
                  “{displayTagline}”
                </p>
              )}

              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose line-clamp-3">
                {displayOverview}
              </p>

              {/* Metadata & TMDB Rating */}
              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs font-mono text-mono-md text-dark-on-surface tabular-nums">
                <span>Release: {item.releaseDate}</span>
                <span>{displayRuntime}</span>
                <span>{displayGenres.join(' · ')}</span>
                {displayRating !== undefined && (
                  <span className={`px-3 py-1 rounded bg-dark-surface-container border ${theme.borderAccent} ${theme.primaryText}`}>
                    TMDB {displayRating.toFixed(1)} / 10
                    {displayVotes ? ` (${displayVotes.toLocaleString()} votes)` : ''}
                  </span>
                )}
                {loadingLive && (
                  <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                    Syncing TMDB...
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section flex flex-col gap-section">
        {/* Timeline Placement & Previous / Next Navigation */}
        <section className={`p-gutter-lg rounded-md ${theme.cardBg} border ${theme.borderAccent} flex flex-col gap-gutter-lg`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div>
              <span className={`font-mono text-mono-sm uppercase tracking-widest ${theme.primaryText}`}>
                Timeline Placement &amp; Viewing Context
              </span>
              <h2 className="font-headline text-headline-md text-dark-on-surface mt-1">
                {item.storyYear} · {item.phase}
              </h2>
            </div>
            <div className="flex flex-wrap gap-gutter-md font-mono text-mono-sm tabular-nums">
              <span className="px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
                Chronological #{item.chronologicalOrder}
              </span>
              <span className="px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
                Release #{item.releaseOrder}
              </span>
              <span className="px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
                Recommended #{item.recommendedOrder}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <div className="p-gutter-md rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
              <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>Chronological Note</span>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-1">{item.viewingNotes.chronological}</p>
            </div>
            <div className="p-gutter-md rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
              <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>Release Note</span>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-1">{item.viewingNotes.release}</p>
            </div>
            <div className="p-gutter-md rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
              <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>Recommended Note</span>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-1">{item.viewingNotes.recommended}</p>
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
            {prevTitle ? (
              <button
                type="button"
                onClick={() => onNavigate({ page: 'title', contentId: prevTitle.id })}
                className="text-left p-gutter-md rounded bg-dark-surface-container-lowest border border-dark-outline-variant hover:border-dark-primary transition-colors cursor-pointer"
              >
                <span className="font-mono text-mono-sm uppercase text-dark-on-surface-variant">
                  ← Previous in Chronology
                </span>
                <div className="font-headline text-title-md text-dark-on-surface mt-0.5">
                  {prevTitle.title}
                </div>
              </button>
            ) : (
              <div className="p-gutter-md rounded bg-dark-surface-container-lowest/40 border border-dark-outline-variant/40 text-dark-on-surface-variant font-mono text-mono-sm">
                Start of Continuity Timeline
              </div>
            )}

            {nextTitle ? (
              <button
                type="button"
                onClick={() => onNavigate({ page: 'title', contentId: nextTitle.id })}
                className="text-right p-gutter-md rounded bg-dark-surface-container-lowest border border-dark-outline-variant hover:border-dark-primary transition-colors cursor-pointer"
              >
                <span className="font-mono text-mono-sm uppercase text-dark-on-surface-variant">
                  Next in Chronology →
                </span>
                <div className="font-headline text-title-md text-dark-on-surface mt-0.5">
                  {nextTitle.title}
                </div>
              </button>
            ) : (
              <div className="text-right p-gutter-md rounded bg-dark-surface-container-lowest/40 border border-dark-outline-variant/40 text-dark-on-surface-variant font-mono text-mono-sm">
                Latest Chapter in Timeline
              </div>
            )}
          </div>
        </section>

        {/* TV Series Season Selector & Episode List */}
        {item.tmdbMediaType === 'tv' && item.seasons && item.seasons.length > 0 && (
          <section className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div>
                <span className={`font-mono text-mono-sm uppercase tracking-widest ${theme.primaryText}`}>
                  Series Guide &amp; Episode Timeline
                </span>
                <h2 className="font-headline text-headline-lg text-dark-on-surface">
                  Seasons &amp; Episodes
                </h2>
              </div>

              <div className="flex flex-wrap gap-gutter-sm" role="tablist">
                {item.seasons.map((season) => (
                  <button
                    key={season.seasonNumber}
                    type="button"
                    role="tab"
                    aria-selected={selectedSeasonNum === season.seasonNumber}
                    onClick={() => setSelectedSeasonNum(season.seasonNumber)}
                    className={`px-gutter-md py-2 rounded font-label text-label-sm uppercase tracking-wider cursor-pointer ${
                      selectedSeasonNum === season.seasonNumber
                        ? `${theme.tabActiveBg} ${theme.tabActiveText}`
                        : 'bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant'
                    }`}
                  >
                    {season.title}
                  </button>
                ))}
              </div>
            </div>

            {activeSeason && (
              <div className={`p-gutter-lg rounded-md ${theme.cardBg} border border-dark-outline-variant flex flex-col gap-gutter-lg`}>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-gutter-md">
                  <div>
                    <h3 className="font-headline text-headline-md text-dark-on-surface">
                      {activeSeason.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant mt-1">
                      {activeSeason.overview}
                    </p>
                  </div>
                  <div className="font-mono text-mono-sm text-right tabular-nums">
                    <div className={theme.primaryText}>{activeSeason.storyPlacement}</div>
                    <div className="text-dark-on-surface-variant">
                      {activeSeason.episodeCount} Episodes · Premiered {activeSeason.airDate}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  {(liveEpisodes ||
                    activeSeason.episodes.map((ep) => ({
                      episodeNumber: ep.episodeNumber,
                      name: ep.title,
                      airDate: ep.airDate,
                      runtime: Number.parseInt(ep.runtime, 10) || undefined,
                      overview: ep.overview,
                      stillUrl: ep.stillPath,
                    }))).map((ep) => (
                    <article
                      key={ep.episodeNumber}
                      className="p-gutter-md rounded bg-dark-surface-container-lowest border border-dark-outline-variant flex gap-gutter-md"
                    >
                      {ep.stillUrl ? (
                        <ResilientImage
                          src={ep.stillUrl}
                          alt={ep.name}
                          className="w-28 h-20 rounded object-cover shrink-0"
                        />
                      ) : (
                        <div className={`w-16 h-16 rounded ${theme.cardElevatedBg} border ${theme.borderAccent} flex items-center justify-center shrink-0 font-mono text-title-md tabular-nums ${theme.primaryText}`}>
                          E{String(ep.episodeNumber).padStart(2, '0')}
                        </div>
                      )}
                      <div className="min-w-0 flex flex-col gap-1">
                        <div className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                          Episode {ep.episodeNumber}
                          {ep.airDate ? ` · ${ep.airDate}` : ''}
                          {ep.runtime ? ` · ${ep.runtime} min` : ''}
                        </div>
                        <h4 className="font-title text-title-md text-dark-on-surface">
                          {ep.name}
                        </h4>
                        <p className="font-body text-body-md text-dark-on-surface-variant line-clamp-2">
                          {ep.overview}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Main Cast & Crew */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl">
          <div className="lg:col-span-2 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-dark-on-surface">Main Cast</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {displayCast.map((actor) => (
                <div
                  key={`${actor.name}-${actor.character}`}
                  className={`p-gutter-md rounded-md ${theme.cardBg} border border-dark-outline-variant flex items-center gap-gutter-md`}
                >
                  {actor.profileUrl ? (
                    <ResilientImage
                      src={actor.profileUrl}
                      alt={actor.name}
                      className="w-14 h-14 rounded-full object-cover shrink-0 border border-dark-outline-variant"
                    />
                  ) : (
                    <div className={`w-14 h-14 rounded-full ${theme.cardElevatedBg} border ${theme.borderAccent} flex items-center justify-center font-headline text-title-md ${theme.primaryText} shrink-0`}>
                      {actor.name
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-title text-title-md text-dark-on-surface truncate">
                      {actor.name}
                    </div>
                    <div className="font-body text-body-md text-dark-on-surface-variant truncate">
                      {actor.character}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-dark-on-surface">Creative Crew</h2>
            <div className={`p-gutter-lg rounded-md ${theme.cardBg} border border-dark-outline-variant flex flex-col gap-gutter-md`}>
              {(tmdbLive?.crew?.length
                ? tmdbLive.crew.map((c) => ({ name: c.name, role: c.job }))
                : item.crew
              ).map((member, idx) => (
                <div key={`${member.name}-${idx}`} className="flex items-center justify-between border-b border-dark-outline-variant/60 pb-2 last:border-none last:pb-0">
                  <span className="font-title text-body-lg text-dark-on-surface">{member.name}</span>
                  <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Official Trailer (when live TMDB trailer key is available) */}
        {tmdbLive?.trailerKey && (
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-dark-on-surface">Official Trailer</h2>
            <div className="aspect-video w-full max-w-4xl rounded-md overflow-hidden border border-dark-outline-variant bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${tmdbLive.trailerKey}`}
                title={`${item.title} Official Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </section>
        )}

        {/* Related Titles */}
        {relatedItems.length > 0 && (
          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-dark-on-surface">
              Related Chapters &amp; Connected Titles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {relatedItems.map((rel) => {
                const relFranchise = FRANCHISE_MAP.get(rel.franchiseId) || franchise;
                return (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onNavigate({ page: 'title', contentId: rel.id })}
                    className={`group text-left p-gutter-md rounded-md ${theme.cardBg} border border-dark-outline-variant hover:${theme.borderAccent} transition-colors flex gap-gutter-md cursor-pointer`}
                  >
                    <PosterArtwork
                      item={rel}
                      franchise={relFranchise}
                      size="sm"
                      className="w-20 h-28 shrink-0"
                    />
                    <div className="min-w-0 flex flex-col justify-between">
                      <div>
                        <span className={`font-mono text-mono-sm uppercase ${theme.primaryText}`}>
                          {relFranchise.shortName} · {rel.releaseYear}
                        </span>
                        <h3 className="font-headline text-title-md text-dark-on-surface line-clamp-2 mt-0.5">
                          {rel.title}
                        </h3>
                      </div>
                      <span className="font-label text-label-sm uppercase text-dark-on-surface-variant group-hover:text-dark-on-surface">
                        Inspect →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
