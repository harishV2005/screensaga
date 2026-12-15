import { useState } from 'react';
import type { AppRoute, Franchise } from '../../types/cineverse';

interface NavbarProps {
  route: AppRoute;
  activeFranchise?: Franchise;
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({ route, activeFranchise, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerClass = activeFranchise
    ? `${activeFranchise.theme.headerBg} backdrop-blur-md`
    : 'border-b border-dark-outline-variant bg-dark-surface/90 backdrop-blur-md';

  const activeTextColor = activeFranchise ? activeFranchise.theme.primaryText : 'text-dark-primary';
  const activeBorderColor = activeFranchise ? 'border-current' : 'border-dark-primary';

  const navItems: Array<{ label: string; target: AppRoute; active: boolean }> = [
    { label: 'Home', target: { page: 'home' }, active: route.page === 'home' },
    { label: 'Universes', target: { page: 'universes' }, active: route.page === 'universes' },
    {
      label: 'Movies & Series',
      target: activeFranchise
        ? { page: 'franchise', franchiseId: activeFranchise.id, tab: 'collection' }
        : { page: 'franchise', franchiseId: 'mcu', tab: 'collection' },
      active: route.page === 'franchise' && route.tab === 'collection',
    },
    {
      label: 'Timeline Guides',
      target: activeFranchise
        ? { page: 'franchise', franchiseId: activeFranchise.id, tab: 'timeline' }
        : { page: 'franchise', franchiseId: 'mcu', tab: 'timeline' },
      active: (route.page === 'franchise' && route.tab !== 'collection') || route.page === 'title',
    },
    { label: 'About', target: { page: 'about' }, active: route.page === 'about' },
  ];

  const handleLink = (target: AppRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-200 ${headerClass}`}>
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo & Wordmark */}
        <button
          type="button"
          onClick={() => handleLink({ page: 'home' })}
          className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary rounded whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src="/assets/aistudio/image_6854c04d.png"
            alt="CINEVERSE site logo"
            className="h-11 w-auto rounded-sm object-contain bg-[#F4F3EE] p-0.5 border border-dark-outline-variant shadow-sm shrink-0"
          />
          <span className="font-headline text-title-lg tracking-widest uppercase text-dark-on-surface">
            CINEVERSE
          </span>
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLink(item.target)}
              className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                item.active
                  ? `${activeTextColor} border-b-2 ${activeBorderColor}`
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Global Search Action & Mobile Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => handleLink({ page: 'search' })}
            aria-label="Global Search"
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-150 cursor-pointer ${
              route.page === 'search'
                ? 'border-dark-primary bg-dark-primary text-dark-on-primary'
                : 'border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-gutter-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLink(item.target)}
                className={`text-left font-label text-label-lg py-2 px-2 rounded transition-colors cursor-pointer ${
                  item.active ? `${activeTextColor} bg-dark-surface-container` : 'text-dark-on-surface'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLink({ page: 'search' })}
              className="text-left font-label text-label-lg py-2 px-2 rounded text-dark-on-surface cursor-pointer"
            >
              Search All Titles & Cast
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
