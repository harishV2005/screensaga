import { useEffect, useMemo, useState } from 'react';
import { FRANCHISE_MAP } from './data/franchises';
import { CONTENT_MAP } from './data/timelineContent';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { HomePage } from './pages/Home/HomePage';
import { UniverseExplorerPage } from './pages/UniverseExplorer/UniverseExplorerPage';
import { FranchisePage } from './pages/Franchise/FranchisePage';
import { TitleDetailPage } from './pages/TitleDetail/TitleDetailPage';
import { SearchPage } from './pages/Search/SearchPage';
import { AboutPage } from './pages/About/AboutPage';
import type { AppRoute, FranchiseId, UniverseCategory } from './types/cineverse';

function parseHashToRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/') return { page: 'home' };

  const [pathPart, queryPart] = hash.split('?');
  const params = new URLSearchParams(queryPart || '');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments[0] === 'universes') {
    const cat = params.get('cat') as UniverseCategory | 'all' | null;
    const q = params.get('q') || undefined;
    return { page: 'universes', initialCategory: cat || 'all', initialQuery: q };
  }

  if (segments[0] === 'universe' && segments[1] && FRANCHISE_MAP.has(segments[1] as FranchiseId)) {
    const tab = (params.get('tab') as 'timeline' | 'collection' | 'characters') || 'timeline';
    const continuityId = params.get('continuity') || undefined;
    return {
      page: 'franchise',
      franchiseId: segments[1] as FranchiseId,
      tab,
      continuityId,
    };
  }

  if (segments[0] === 'title' && segments[1] && CONTENT_MAP.has(segments[1])) {
    return { page: 'title', contentId: segments[1] };
  }

  if (segments[0] === 'search') {
    return { page: 'search', initialQuery: params.get('q') || undefined };
  }

  if (segments[0] === 'about') {
    return { page: 'about' };
  }

  return { page: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'universes': {
      const sp = new URLSearchParams();
      if (route.initialCategory && route.initialCategory !== 'all') sp.set('cat', route.initialCategory);
      if (route.initialQuery) sp.set('q', route.initialQuery);
      const q = sp.toString();
      return q ? `#/universes?${q}` : '#/universes';
    }
    case 'franchise': {
      const sp = new URLSearchParams();
      if (route.tab && route.tab !== 'timeline') sp.set('tab', route.tab);
      if (route.continuityId) sp.set('continuity', route.continuityId);
      const q = sp.toString();
      return q ? `#/universe/${route.franchiseId}?${q}` : `#/universe/${route.franchiseId}`;
    }
    case 'title':
      return `#/title/${route.contentId}`;
    case 'search':
      return route.initialQuery ? `#/search?q=${encodeURIComponent(route.initialQuery)}` : '#/search';
    case 'about':
      return '#/about';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeFranchise = useMemo(() => {
    if (route.page === 'franchise') {
      return FRANCHISE_MAP.get(route.franchiseId);
    }
    if (route.page === 'title') {
      const content = CONTENT_MAP.get(route.contentId);
      return content ? FRANCHISE_MAP.get(content.franchiseId) : undefined;
    }
    return undefined;
  }, [route]);

  const shellSurface = activeFranchise ? activeFranchise.theme.surfaceBg : 'bg-dark-surface';

  return (
    <div className={`min-h-screen flex flex-col ${shellSurface} text-dark-on-surface transition-colors duration-300`}>
      <Navbar route={route} activeFranchise={activeFranchise} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'universes' && (
          <UniverseExplorerPage
            initialCategory={route.initialCategory}
            initialQuery={route.initialQuery}
            onNavigate={navigate}
          />
        )}
        {route.page === 'franchise' && (
          <FranchisePage
            franchiseId={route.franchiseId}
            initialTab={route.tab}
            initialContinuityId={route.continuityId}
            onNavigate={navigate}
          />
        )}
        {route.page === 'title' && (
          <TitleDetailPage contentId={route.contentId} onNavigate={navigate} />
        )}
        {route.page === 'search' && (
          <SearchPage initialQuery={route.initialQuery} onNavigate={navigate} />
        )}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
      </main>

      <Footer activeFranchise={activeFranchise} onNavigate={navigate} />
    </div>
  );
}
