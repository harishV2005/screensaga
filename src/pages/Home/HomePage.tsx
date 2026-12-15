import { motion } from 'motion/react';
import { FRANCHISES, FRANCHISE_MAP } from '../../data/franchises';
import { FranchiseIntroVideo } from '../../components/FranchiseIntroVideo/FranchiseIntroVideo';
import { HeroTrailerPlayer } from '../../components/HeroTrailerPlayer/HeroTrailerPlayer';
import type { AppRoute, UniverseCategory } from '../../types/cineverse';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

const GENRE_CARDS: Array<{
  title: string;
  subtitle: string;
  icon: string;
  category: UniverseCategory;
}> = [
  { title: 'Superhero Universes', subtitle: 'MCU, DC Universe, X-Men', icon: 'bolt', category: 'superhero' },
  { title: 'Fantasy Universes', subtitle: 'Wizarding World, Middle-earth', icon: 'auto_fix_high', category: 'fantasy' },
  { title: 'Science Fiction', subtitle: 'Star Wars, Transformers', icon: 'rocket_launch', category: 'scifi' },
  { title: 'Action Franchises', subtitle: 'James Bond, Fast & Furious, Mission: Impossible', icon: 'local_fire_department', category: 'action' },
  { title: 'Monster Universes', subtitle: 'MonsterVerse, Jurassic World', icon: 'pets', category: 'monsters' },
  { title: 'Adventure Franchises', subtitle: 'Pirates of the Caribbean, Jurassic Park', icon: 'explore', category: 'adventure' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const mcu = FRANCHISE_MAP.get('mcu');
  const starWars = FRANCHISE_MAP.get('star-wars');

  const scrollToUniverses = () => {
    const el = document.getElementById('universes-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Full-Screen Cinematic Hero with Responsive Video Background & Fade-In Controls */}
      <section className="relative overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container-lowest min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] flex flex-col justify-between">
        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section pb-gutter-xl lg:pt-28 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl flex flex-col gap-gutter-lg"
          >
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-gutter-xs rounded-sm bg-dark-surface-container/90 border border-dark-outline-variant">
              <span className="material-symbols-outlined text-dark-primary text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
                CINEVERSE · 13 CINEMATIC UNIVERSES
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance uppercase tracking-tight">
              EVERY UNIVERSE HAS A STORY.
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Discover the right order. Explore every cinematic universe across chronological, release, and curated viewing paths—without spoilers or clutter.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={scrollToUniverses}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider transition-transform duration-150 hover:scale-[1.02] cursor-pointer"
              >
                <span>Explore Universes</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'franchise', franchiseId: 'mcu', tab: 'timeline' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-dark-outline-variant bg-dark-surface-container/90 text-dark-on-surface font-label text-label-lg uppercase tracking-wider transition-colors duration-150 hover:bg-dark-surface-container-high cursor-pointer"
              >
                <span>Discover Timelines</span>
              </button>
            </div>
          </motion.div>
        </div>

        <HeroTrailerPlayer onNavigate={onNavigate} />
      </section>

      {/* SECTION A: EXPLORE CINEMATIC UNIVERSES (13 Franchise Cards) */}
      <section id="universes-grid" className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
              Section A · The 13 Franchises
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Explore Cinematic Universes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'universes' })}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline cursor-pointer self-start md:self-auto"
          >
            <span>Filter All 13 Universes</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Easy-Access 13-Franchise Quick-Jump Directory */}
        <div
          aria-label="Quick access to all 13 franchises"
          className="mb-gutter-xl p-gutter-md rounded-md bg-dark-surface-container-low border border-dark-outline-variant"
        >
          <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-on-surface-variant">
              Instant Universe Access · All 13 Franchises
            </span>
            <span className="font-mono text-mono-sm text-dark-primary hidden sm:inline">
              Select any franchise to open its themed timeline
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-gutter-xs">
            {FRANCHISES.map((franchise, idx) => (
              <button
                key={`quick-${franchise.id}`}
                type="button"
                onClick={() => onNavigate({ page: 'franchise', franchiseId: franchise.id })}
                className="group flex items-center gap-2 px-3 py-2 rounded bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary text-left transition-colors cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-title-md shrink-0"
                  style={{ color: franchise.theme.accentHex }}
                  aria-hidden="true"
                >
                  {franchise.logoIcon}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-label text-label-sm text-dark-on-surface truncate group-hover:text-dark-primary transition-colors">
                    {franchise.shortName}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-dark-on-surface-variant tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {FRANCHISES.map((franchise, index) => {
            const isFeaturedWide = index === FRANCHISES.length - 1;
            return (
              <button
                key={franchise.id}
                type="button"
                onClick={() => onNavigate({ page: 'franchise', franchiseId: franchise.id })}
                className={`group relative text-left rounded-md overflow-hidden border border-dark-outline-variant hover:border-dark-primary bg-dark-surface-container min-h-80 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                  isFeaturedWide ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <FranchiseIntroVideo
                  franchise={franchise}
                  className="absolute inset-0 w-full h-full"
                />

                <div
                  className={`absolute inset-0 ${
                    isFeaturedWide
                      ? 'bg-gradient-to-r from-dark-surface via-dark-surface/80 to-dark-surface/20'
                      : 'bg-gradient-to-t from-dark-surface via-dark-surface/75 to-dark-surface/15'
                  }`}
                />

                {/* Top Emblem Badge for instant recognition */}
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
                  <span className="px-2 py-0.5 rounded-sm bg-dark-surface/80 font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                    {franchise.totalLabel} Titles
                  </span>
                </div>

                <div className={`relative flex flex-col gap-gutter-xs ${isFeaturedWide ? 'p-gutter-xl max-w-2xl' : 'p-gutter-lg'}`}>
                  <span
                    className="font-mono text-mono-sm uppercase"
                    style={{ color: franchise.theme.accentHex }}
                  >
                    {franchise.kicker}
                  </span>
                  <h3 className={`font-headline text-dark-on-surface ${isFeaturedWide ? 'text-headline-lg-mobile md:text-headline-lg' : 'text-headline-md'}`}>
                    {franchise.name}
                  </h3>
                  <p className={`font-body text-dark-on-surface-variant ${isFeaturedWide ? 'text-body-lg' : 'text-body-md line-clamp-2'}`}>
                    {franchise.description}
                  </p>
                  <span className="mt-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-dark-primary">
                    <span>Explore Universe</span>
                    <span className="material-symbols-outlined text-title-md transition-transform group-hover:translate-x-1" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION B: FEATURED UNIVERSES */}
      <section id="featured" className="border-y border-dark-outline-variant bg-dark-surface-container-low py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
              Section B · Spotlight
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
              Featured Universes
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            {mcu && (
              <article className="relative rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container min-h-80 flex flex-col justify-end">
                <FranchiseIntroVideo
                  franchise={mcu}
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/80 to-dark-surface/20" />
                <div className="relative p-gutter-xl flex flex-col gap-gutter-sm">
                  <span className="self-start px-gutter-sm py-0.5 rounded-sm bg-dark-surface/90 font-mono text-mono-sm text-mcu-gold uppercase">
                    Infinity Saga → Multiverse Saga
                  </span>
                  <h3 className="font-headline text-headline-lg text-dark-on-surface">
                    Marvel Cinematic Universe
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-balance">
                    Navigate 79 interconnected MCU films, standalone chapters like Moon Knight, Defenders series, and Marvel multiverse titles in chronological, release, or recommended order.
                  </p>
                  <div className="pt-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'franchise', franchiseId: 'mcu', tab: 'timeline' })}
                      className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider hover:opacity-95 cursor-pointer"
                    >
                      <span>Open MCU Timeline</span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {starWars && (
              <article className="relative rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container min-h-80 flex flex-col justify-end">
                <FranchiseIntroVideo
                  franchise={starWars}
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/80 to-dark-surface/20" />
                <div className="relative p-gutter-xl flex flex-col gap-gutter-sm">
                  <span className="self-start px-gutter-sm py-0.5 rounded-sm bg-dark-surface/90 font-mono text-mono-sm text-dark-primary uppercase">
                    Canon &amp; Legends Continuities
                  </span>
                  <h3 className="font-headline text-headline-lg text-dark-on-surface">
                    Star Wars Galaxy
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Trace the High Republic, Fall of the Jedi, and New Republic eras with Canon and Legends clearly separated.
                  </p>
                  <div className="pt-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'franchise', franchiseId: 'star-wars', tab: 'timeline' })}
                      className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface font-label text-label-lg uppercase tracking-wider hover:bg-dark-surface-container-highest cursor-pointer"
                    >
                      <span>Explore Star Wars</span>
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* SECTION C: EXPLORE BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
            Section C · Browse by Genre
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Explore by Category
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {GENRE_CARDS.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onNavigate({ page: 'universes', initialCategory: card.category })}
              className="p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary transition-colors duration-150 flex items-center justify-between text-left cursor-pointer"
            >
              <div>
                <h3 className="font-title text-title-lg text-dark-on-surface">{card.title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{card.subtitle}</p>
              </div>
              <span className="material-symbols-outlined text-dark-primary text-headline-md shrink-0 ml-3" aria-hidden="true">
                {card.icon}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION D: WHAT MAKES CINEVERSE SPECIAL */}
      <section id="about-cineverse" className="border-t border-dark-outline-variant bg-dark-surface-container-low py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
                Section D · Editorial Precision
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
                What Makes CINEVERSE Special
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="font-label text-label-lg text-dark-primary hover:underline cursor-pointer self-start md:self-auto"
            >
              Read Full Guide →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
              <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                timeline
              </span>
              <h3 className="font-headline text-title-lg text-dark-on-surface">
                Correct Chronological Order
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Switch effortlessly between story chronology, theatrical release order, and curated viewing paths without mixing separate continuities.
              </p>
            </article>

            <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
              <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                movie_filter
              </span>
              <h3 className="font-headline text-title-lg text-dark-on-surface">
                Complete Movie &amp; Series Collections
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Every feature film, television season, animated spin-off, and special placed in its exact narrative chapter.
              </p>
            </article>

            <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
              <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                menu_book
              </span>
              <h3 className="font-headline text-title-lg text-dark-on-surface">
                Detailed Cinematic Information
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Spoiler-free overviews, verified TMDB ratings, cast and director credits, and dedicated continuity notes.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
