export type FranchiseId =
  | 'mcu'
  | 'harry-potter'
  | 'star-wars'
  | 'james-bond'
  | 'x-men'
  | 'dc'
  | 'fast-furious'
  | 'jurassic'
  | 'middle-earth'
  | 'transformers'
  | 'mission-impossible'
  | 'pirates'
  | 'monsterverse';

export type ViewingOrderMode = 'chronological' | 'release' | 'recommended';

export type MediaType = 'Movie' | 'TV Series' | 'Animated Series' | 'Special' | 'Short Film';

export type CanonStatus =
  | 'Canon'
  | 'Alternate Reality'
  | 'Legends'
  | 'Reboot Continuity'
  | 'Classic Continuity'
  | 'Optional';

export type UniverseCategory =
  | 'superhero'
  | 'fantasy'
  | 'scifi'
  | 'action'
  | 'adventure'
  | 'monsters';

export interface FranchiseTheme {
  id: FranchiseId;
  surfaceBg: string;
  cardBg: string;
  cardElevatedBg: string;
  headerBg: string;
  borderAccent: string;
  primaryAccent: string;
  primaryText: string;
  secondaryAccent: string;
  badgeBg: string;
  badgeText: string;
  tabActiveBg: string;
  tabActiveText: string;
  pillActiveBg: string;
  pillActiveText: string;
  heroGradient: string;
  cardGradient: string;
  accentHex: string;
  secondaryHex: string;
  ambientEffect: FranchiseId;
}

export interface Continuity {
  id: string;
  franchiseId: FranchiseId;
  name: string;
  description: string;
  canonStatus: CanonStatus;
}

export interface CastMember {
  id: string;
  name: string;
  character: string;
  knownFor?: string;
  profilePath?: string;
}

export interface CrewMember {
  name: string;
  role: 'Director' | 'Creator' | 'Writer' | 'Producer';
}

export interface EpisodeInfo {
  episodeNumber: number;
  title: string;
  airDate: string;
  runtime: string;
  overview: string;
  stillPath?: string;
}

export interface SeasonInfo {
  seasonNumber: number;
  title: string;
  episodeCount: number;
  airDate: string;
  storyPlacement: string;
  overview: string;
  episodes: EpisodeInfo[];
}

export interface ContentItem {
  id: string;
  tmdbId: number;
  tmdbMediaType: 'movie' | 'tv';
  franchiseId: FranchiseId;
  continuityId: string;
  title: string;
  tagline?: string;
  mediaType: MediaType;
  overview: string;
  releaseDate: string;
  releaseYear: number;
  runtime: string;
  ageRating?: string;
  genres: string[];
  tmdbRating?: number;
  tmdbVoteCount?: number;
  posterPath?: string;
  backdropPath?: string;
  trailerKey?: string;
  cast: CastMember[];
  crew: CrewMember[];
  storyYear: string;
  era: string;
  phase: string;
  canonStatus: CanonStatus;
  chronologicalOrder: number;
  releaseOrder: number;
  recommendedOrder: number;
  viewingNotes: {
    chronological: string;
    release: string;
    recommended: string;
  };
  isOptional?: boolean;
  seasons?: SeasonInfo[];
  relatedIds: string[];
}

export interface FranchiseCharacter {
  id: string;
  franchiseId: FranchiseId;
  name: string;
  actor: string;
  description: string;
  appearanceIds: string[];
}

export interface FranchiseEra {
  id: string;
  label: string;
  years: string;
  description: string;
}

export interface Franchise {
  id: FranchiseId;
  name: string;
  shortName: string;
  kicker: string;
  tagline: string;
  description: string;
  aboutExtended: string;
  heroImage?: string;
  fallbackGradient: string;
  logoIcon: string;
  categories: UniverseCategory[];
  categoryLabel: string;
  firstReleaseDate: string;
  firstReleaseYear: number;
  latestEra: string;
  movieCount: number;
  seriesCount: number;
  totalLabel: string;
  relatedFranchiseId?: FranchiseId;
  relatedTitle?: string;
  relatedDescription?: string;
  theme: FranchiseTheme;
  eras: FranchiseEra[];
  continuities: Continuity[];
  featuredCharacters: FranchiseCharacter[];
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'universes'; initialCategory?: UniverseCategory | 'all'; initialQuery?: string }
  | { page: 'franchise'; franchiseId: FranchiseId; tab?: 'timeline' | 'collection' | 'characters'; continuityId?: string }
  | { page: 'title'; contentId: string }
  | { page: 'search'; initialQuery?: string }
  | { page: 'about' };
