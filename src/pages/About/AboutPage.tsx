import type { AppRoute } from '../../types/cineverse';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-5xl mx-auto px-gutter-md md:px-page-margin py-section">
      <div className="flex flex-col gap-gutter-md border-b border-dark-outline-variant pb-gutter-xl mb-gutter-xl">
        <span className="font-mono text-mono-sm uppercase tracking-widest text-dark-primary">
          Editorial Manifesto &amp; Methodology
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-lg text-dark-on-surface uppercase">
          EVERY STORY DESERVES THE RIGHT ORDER.
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
          CINEVERSE is a universal cinematic timeline and viewing-order guide built to help enthusiasts navigate sprawling film and television universes without losing narrative clarity or running into spoilers.
        </p>
      </div>

      {/* Three Viewing Modes */}
      <section className="mb-section">
        <h2 className="font-headline text-headline-lg text-dark-on-surface mb-gutter-lg">
          How Our Three Viewing Modes Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <article className="p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-dark-primary">Mode 01</span>
            <h3 className="font-headline text-title-lg text-dark-on-surface">Chronological Order</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Arranges films, television seasons, specials, and prelude shorts strictly by their in-universe historical timeline—from 1943 in Earth-616 or 1926 in the Wizarding World to Tokyo Drift’s true post-Fast 6 placement.
            </p>
          </article>

          <article className="p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-dark-primary">Mode 02</span>
            <h3 className="font-headline text-title-lg text-dark-on-surface">Release Order</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Preserves original theatrical and streaming debut dates so you can experience every franchise exactly as audiences witnessed its evolution over the decades.
            </p>
          </article>

          <article className="p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-dark-primary">Mode 03</span>
            <h3 className="font-headline text-title-lg text-dark-on-surface">Recommended Order</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              A spoiler-aware curated sequence designed for first-time viewers—keeping iconic reveals intact (such as Star Wars flashback order or watching Captain Marvel before Endgame).
            </p>
          </article>
        </div>
      </section>

      {/* Continuity Separation */}
      <section className="p-gutter-xl rounded-md bg-dark-surface-container-low border border-dark-outline-variant mb-section flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-dark-on-surface">
          Continuity Separation &amp; Canon Integrity
        </h2>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          CINEVERSE never collapses incompatible realities into a single misleading list. Star Wars Legends is separated from Canon; DCU, DCEU, Christopher Nolan’s Dark Knight Trilogy, and Matt Reeves’ The Batman retain independent tracks; and Fox’s Original vs. Revised X-Men branches are clearly marked.
        </p>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          Movie and television metadata, release dates, runtimes, credits, and vote averages are sourced from TMDB (The Movie Database) API when configured and clearly labeled as TMDB ratings.
        </p>
        <div className="pt-gutter-sm flex flex-wrap gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'universes' })}
            className="px-gutter-lg py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider cursor-pointer"
          >
            Explore All 13 Universes
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'franchise', franchiseId: 'mcu', tab: 'timeline' })}
            className="px-gutter-lg py-2.5 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-lg uppercase tracking-wider cursor-pointer"
          >
            Open MCU Timeline
          </button>
        </div>
      </section>
    </div>
  );
}
