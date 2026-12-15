export interface TmdbLiveDetails {
  configured: boolean;
  error?: string;
  title?: string;
  tagline?: string;
  overview?: string;
  releaseDate?: string;
  runtime?: number;
  voteAverage?: number;
  voteCount?: number;
  posterUrl?: string;
  backdropUrl?: string;
  genres?: string[];
  trailerKey?: string;
  cast?: Array<{
    id: number;
    name: string;
    character: string;
    profileUrl?: string;
  }>;
  crew?: Array<{
    name: string;
    job: string;
  }>;
  seasons?: Array<{
    seasonNumber: number;
    name: string;
    episodeCount: number;
    airDate?: string;
    overview?: string;
    posterUrl?: string;
  }>;
}

export interface TmdbSeasonEpisode {
  episodeNumber: number;
  name: string;
  airDate?: string;
  runtime?: number;
  overview?: string;
  stillUrl?: string;
}

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

function toTmdbImage(path: string | null | undefined, size = 'w500'): string | undefined {
  if (!path) return undefined;
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export async function fetchTmdbContentDetails(
  tmdbId: number,
  mediaType: 'movie' | 'tv'
): Promise<TmdbLiveDetails> {
  try {
    const endpoint = mediaType === 'movie' ? `/api/tmdb/movie/${tmdbId}` : `/api/tmdb/tv/${tmdbId}`;
    const res = await fetch(endpoint);
    const data = await res.json();

    if (!data.configured) {
      return { configured: false };
    }
    if (data.error || !data.payload) {
      return { configured: true, error: data.error || 'Unable to load TMDB metadata' };
    }

    const p = data.payload;
    const videos: Array<{ site: string; type: string; key: string; official?: boolean }> =
      p.videos?.results || [];
    const trailer =
      videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official) ||
      videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
      videos.find((v) => v.site === 'YouTube');

    const rawCast: Array<{ id: number; name: string; character?: string; profile_path?: string }> =
      p.credits?.cast || [];
    const rawCrew: Array<{ name: string; job?: string }> = p.credits?.crew || [];

    return {
      configured: true,
      title: mediaType === 'movie' ? p.title : p.name,
      tagline: p.tagline || undefined,
      overview: p.overview || undefined,
      releaseDate: mediaType === 'movie' ? p.release_date : p.first_air_date,
      runtime: mediaType === 'movie' ? p.runtime : p.episode_run_time?.[0],
      voteAverage: typeof p.vote_average === 'number' ? Number(p.vote_average.toFixed(1)) : undefined,
      voteCount: typeof p.vote_count === 'number' ? p.vote_count : undefined,
      posterUrl: toTmdbImage(p.poster_path, 'w500'),
      backdropUrl: toTmdbImage(p.backdrop_path, 'w1280'),
      genres: Array.isArray(p.genres) ? p.genres.map((g: { name: string }) => g.name) : undefined,
      trailerKey: trailer?.key && /^[a-zA-Z0-9_-]{6,20}$/.test(trailer.key) ? trailer.key : undefined,
      cast: rawCast.slice(0, 8).map((c) => ({
        id: c.id,
        name: c.name,
        character: c.character || 'Featured Role',
        profileUrl: toTmdbImage(c.profile_path, 'w185'),
      })),
      crew: rawCrew
        .filter((cr) => ['Director', 'Screenplay', 'Writer', 'Producer', 'Executive Producer'].includes(cr.job || ''))
        .slice(0, 6)
        .map((cr) => ({ name: cr.name, job: cr.job || 'Crew' })),
      seasons: Array.isArray(p.seasons)
        ? p.seasons
            .filter((s: { season_number: number }) => s.season_number > 0)
            .map((s: { season_number: number; name: string; episode_count: number; air_date?: string; overview?: string; poster_path?: string }) => ({
              seasonNumber: s.season_number,
              name: s.name,
              episodeCount: s.episode_count,
              airDate: s.air_date,
              overview: s.overview,
              posterUrl: toTmdbImage(s.poster_path, 'w342'),
            }))
        : undefined,
    };
  } catch {
    return { configured: false };
  }
}

export async function fetchTmdbSeasonEpisodes(
  tmdbId: number,
  seasonNumber: number
): Promise<TmdbSeasonEpisode[] | null> {
  try {
    const res = await fetch(`/api/tmdb/tv/${tmdbId}/season/${seasonNumber}`);
    const data = await res.json();
    if (!data.configured || !data.payload?.episodes) return null;
    return data.payload.episodes.map(
      (ep: {
        episode_number: number;
        name: string;
        air_date?: string;
        runtime?: number;
        overview?: string;
        still_path?: string;
      }) => ({
        episodeNumber: ep.episode_number,
        name: ep.name,
        airDate: ep.air_date,
        runtime: ep.runtime,
        overview: ep.overview,
        stillUrl: toTmdbImage(ep.still_path, 'w500'),
      })
    );
  } catch {
    return null;
  }
}
