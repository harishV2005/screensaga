import type { AppRoute, Franchise } from '../../types/cineverse';

interface FooterProps {
  activeFranchise?: Franchise;
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ activeFranchise, onNavigate }: FooterProps) {
  const accentText = activeFranchise ? activeFranchise.theme.primaryText : 'text-dark-primary';
  const borderClass = activeFranchise ? activeFranchise.theme.borderAccent : 'border-dark-outline-variant';

  return (
    <footer className={`border-t ${borderClass} bg-dark-surface-container-lowest py-gutter-xl`}>
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <img
              src="/assets/aistudio/image_6854c04d.png"
              alt="CINEVERSE site logo"
              className="h-14 w-auto rounded-sm object-contain bg-[#F4F3EE] p-1 border border-dark-outline-variant shadow-sm shrink-0"
            />
            <span className="font-headline text-title-lg tracking-widest uppercase text-dark-on-surface">
              CINEVERSE
            </span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
            Enter the universe. Discover the story. A universal cinematic timeline and viewing-order guide across 13 iconic franchises.
          </p>
          <p className="font-mono text-mono-sm text-dark-outline pt-gutter-sm">
            Data attribution: TMDB API &amp; curated continuity datasets. Unofficial cinematic encyclopedia.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h4 className={`font-label text-label-sm uppercase tracking-widest ${accentText}`}>Navigation</h4>
          <button type="button" onClick={() => onNavigate({ page: 'home' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Home
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'universes' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Universes
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'franchise', franchiseId: 'mcu', tab: 'timeline' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Timeline Guides
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'search' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Global Search
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'about' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            About &amp; Credits
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h4 className={`font-label text-label-sm uppercase tracking-widest ${accentText}`}>Top Franchises</h4>
          <button type="button" onClick={() => onNavigate({ page: 'franchise', franchiseId: 'mcu' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Marvel Cinematic Universe
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'franchise', franchiseId: 'star-wars' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Star Wars
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'franchise', franchiseId: 'harry-potter' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Wizarding World
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'franchise', franchiseId: 'dc' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            DC Universe
          </button>
          <button type="button" onClick={() => onNavigate({ page: 'franchise', franchiseId: 'middle-earth' })} className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer">
            Middle-earth
          </button>
        </div>
      </div>
    </footer>
  );
}
