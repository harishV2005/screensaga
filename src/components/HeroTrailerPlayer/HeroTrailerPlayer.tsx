import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FRANCHISE_MAP, HERO_COLLAGE_IMAGE } from '../../data/franchises';
import { fetchTmdbContentDetails } from '../../services/tmdb/tmdbService';
import type { AppRoute, FranchiseId } from '../../types/cineverse';

const STUDIO_INTRO_VIDEO_URL = '/videos/cineverse-intro.mp4';

interface ReelScene {
  id: string;
  franchiseId: FranchiseId;
  title: string;
  subtitle: string;
  videoUrl: string;
  fallbackPoster: string;
  tmdbId: number;
  tmdbMediaType: 'movie' | 'tv';
}

const REEL_SCENES: ReelScene[] = [
  {
    id: 'reel-studio-intro',
    franchiseId: 'mcu',
    title: 'CINEVERSE Studio Opening Sequence',
    subtitle: 'Original 14s Multiverse Fanfare Intro · 13 Cinematic Universes',
    videoUrl: STUDIO_INTRO_VIDEO_URL,
    fallbackPoster: HERO_COLLAGE_IMAGE,
    tmdbId: 299534,
    tmdbMediaType: 'movie',
  },
  {
    id: 'reel-mcu',
    franchiseId: 'mcu',
    title: 'Marvel Cinematic Universe',
    subtitle: 'Infinity Saga, Multiverse Saga & Connected Marvel Realities',
    videoUrl: '/videos/intros/mcu.mp4',
    fallbackPoster: FRANCHISE_MAP.get('mcu')?.heroImage || HERO_COLLAGE_IMAGE,
    tmdbId: 299536,
    tmdbMediaType: 'movie',
  },
  {
    id: 'reel-starwars',
    franchiseId: 'star-wars',
    title: 'Star Wars Galaxy',
    subtitle: 'High Republic, Rebellion & New Republic Eras',
    videoUrl: '/videos/intros/star-wars.mp4',
    fallbackPoster: FRANCHISE_MAP.get('star-wars')?.heroImage || HERO_COLLAGE_IMAGE,
    tmdbId: 11,
    tmdbMediaType: 'movie',
  },
  {
    id: 'reel-potter',
    franchiseId: 'harry-potter',
    title: 'Wizarding World',
    subtitle: '1926 Grindelwald Era to the Battle of Hogwarts',
    videoUrl: '/videos/intros/harry-potter.mp4',
    fallbackPoster: FRANCHISE_MAP.get('harry-potter')?.heroImage || HERO_COLLAGE_IMAGE,
    tmdbId: 671,
    tmdbMediaType: 'movie',
  },
  {
    id: 'reel-monsterverse',
    franchiseId: 'monsterverse',
    title: 'MonsterVerse',
    subtitle: 'Monarch Archives · Godzilla & Kong',
    videoUrl: '/videos/intros/monsterverse.mp4',
    fallbackPoster: FRANCHISE_MAP.get('monsterverse')?.heroImage || HERO_COLLAGE_IMAGE,
    tmdbId: 399566,
    tmdbMediaType: 'movie',
  },
];

interface HeroTrailerPlayerProps {
  onNavigate: (route: AppRoute) => void;
}

export function HeroTrailerPlayer({ onNavigate }: HeroTrailerPlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [isMuted, setIsMuted] = useState(true);
  const [videoDuration, setVideoDuration] = useState(14);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoErrorMap, setVideoErrorMap] = useState<Record<string, boolean>>({});
  const [posterErrorMap, setPosterErrorMap] = useState<Record<string, boolean>>({});
  const [trailerKeys, setTrailerKeys] = useState<Record<string, string>>({});
  const [theaterOpen, setTheaterOpen] = useState(false);

  const activeScene = REEL_SCENES[sceneIndex];
  const isMainStudioIntro = sceneIndex === 0;
  const activeTrailerKey = !isMainStudioIntro ? trailerKeys[activeScene.id] : undefined;
  const hasVideoError = Boolean(videoErrorMap[activeScene.id]);
  const hasPosterError = Boolean(posterErrorMap[activeScene.id]);
  const showVideoLayer = !activeTrailerKey && !hasVideoError;

  // Reset readiness transition cleanly whenever switching video scenes
  useEffect(() => {
    setVideoReady(false);
    setVideoProgress(0);
  }, [activeScene.id]);

  // Keep HTML5 <video> playback synced with play/pause, mute, and modal state
  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video || !showVideoLayer) return;

    video.muted = isMuted;
    if (isPlaying && !theaterOpen) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => undefined);
        });
      }
    } else {
      video.pause();
    }
  }, [activeScene.videoUrl, showVideoLayer, isPlaying, isMuted, theaterOpen]);

  // Load authorized YouTube trailers via TMDB backend proxy when available for secondary scenes
  useEffect(() => {
    let cancelled = false;
    if (isMainStudioIntro || trailerKeys[activeScene.id]) return;

    fetchTmdbContentDetails(activeScene.tmdbId, activeScene.tmdbMediaType).then((details) => {
      if (!cancelled && details.configured && details.trailerKey) {
        setTrailerKeys((prev) => ({
          ...prev,
          [activeScene.id]: details.trailerKey!,
        }));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeScene.id, activeScene.tmdbId, activeScene.tmdbMediaType, isMainStudioIntro, trailerKeys]);

  const handleNextScene = () => {
    setSceneIndex((prev) => (prev + 1) % REEL_SCENES.length);
  };

  const handlePrevScene = () => {
    setSceneIndex((prev) => (prev - 1 + REEL_SCENES.length) % REEL_SCENES.length);
  };

  const handleReplayIntro = () => {
    setSceneIndex(0);
    setIsPlaying(true);
    window.setTimeout(() => {
      const targetVideo = theaterOpen ? modalVideoRef.current : bgVideoRef.current;
      if (targetVideo) {
        targetVideo.currentTime = 0;
        targetVideo.play().catch(() => undefined);
      }
    }, 20);
  };

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (ratio: number) => {
    const video = bgVideoRef.current;
    if (!video || !Number.isFinite(videoDuration) || videoDuration <= 0) return;
    const nextTime = Math.max(0, Math.min(videoDuration, ratio * videoDuration));
    video.currentTime = nextTime;
    setVideoProgress(nextTime);
  };

  const progressPct =
    videoDuration > 0 ? Math.min(100, Math.max(0, (videoProgress / videoDuration) * 100)) : 0;

  return (
    <>
      {/* Responsive Video Background with Fallback Poster & Smooth Fade-In */}
      <div className="absolute inset-0 overflow-hidden bg-[#120406]">
        {/* Fallback Poster Layer (displays seamlessly while buffering, on error, or in reduced motion) */}
        <AnimatePresence mode="sync">
          <motion.div
            key={`poster-${activeScene.id}`}
            initial={{ opacity: 0.7 }}
            animate={{
              opacity:
                activeTrailerKey || (videoReady && !hasVideoError && isPlaying) ? 0.15 : 0.78,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            {!hasPosterError ? (
              <img
                src={activeScene.fallbackPoster}
                alt={`${activeScene.title} fallback poster`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setPosterErrorMap((prev) => ({ ...prev, [activeScene.id]: true }))
                }
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#5A0B11] via-[#1C0609] to-[#0E0908]" />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Live Responsive Video / Trailer Layer */}
        {activeTrailerKey && isPlaying ? (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <iframe
              key={`${activeTrailerKey}-${isMuted ? 'muted' : 'unmuted'}`}
              src={`https://www.youtube-nocookie.com/embed/${activeTrailerKey}?autoplay=1&mute=${
                isMuted ? 1 : 0
              }&controls=0&loop=1&playlist=${activeTrailerKey}&playsinline=1&rel=0&modestbranding=1`}
              title={`${activeScene.title} trailer`}
              allow="autoplay; encrypted-media"
              className="absolute top-1/2 left-1/2 w-[140%] h-[140%] -translate-x-1/2 -translate-y-1/2 object-cover opacity-75"
            />
          </div>
        ) : !hasVideoError ? (
          <video
            key={activeScene.videoUrl}
            ref={bgVideoRef}
            poster={activeScene.fallbackPoster}
            autoPlay={!prefersReducedMotion}
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            aria-label={activeScene.title}
            onLoadedMetadata={(e) => {
              const dur = e.currentTarget.duration;
              if (Number.isFinite(dur) && dur > 0) setVideoDuration(dur);
            }}
            onCanPlay={() => setVideoReady(true)}
            onTimeUpdate={(e) => {
              setVideoProgress(e.currentTarget.currentTime);
            }}
            onError={() =>
              setVideoErrorMap((prev) => ({ ...prev, [activeScene.id]: true }))
            }
            className={`w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
              videoReady ? 'opacity-90' : 'opacity-0'
            }`}
          >
            <source src={activeScene.videoUrl} type="video/mp4" />
          </video>
        ) : null}

        {/* Directional Gradient Scrims preserving 4.5:1+ headline legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-dark-surface/95 via-dark-surface/65 to-dark-surface/20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface/35" />
      </div>

      {/* Smooth Fade-In Control Dock */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-7xl mx-auto px-gutter-md md:px-page-margin pb-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md opacity-90 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300"
      >
        <button
          type="button"
          onClick={() => onNavigate({ page: 'franchise', franchiseId: activeScene.franchiseId })}
          className="group inline-flex items-center gap-gutter-sm px-3 py-2 rounded bg-dark-surface-container/85 backdrop-blur-md border border-dark-outline-variant hover:border-dark-primary transition-colors text-left cursor-pointer max-w-full sm:max-w-md"
        >
          <span
            className="material-symbols-outlined text-title-md text-dark-primary shrink-0"
            aria-hidden="true"
          >
            theaters
          </span>
          <div className="flex flex-col min-w-0 flex-1">
            <span className="font-mono text-mono-sm uppercase tracking-wider text-dark-primary tabular-nums truncate">
              {hasVideoError
                ? 'Fallback Poster Active'
                : `Opening Video · ${String(Math.floor(videoProgress)).padStart(2, '0')}s / ${String(Math.round(videoDuration)).padStart(2, '0')}s`}
            </span>
            <span className="font-title text-body-md text-dark-on-surface group-hover:underline truncate">
              {activeScene.title}
            </span>
          </div>
        </button>

        {/* Playback, Seek Progress, Replay, Audio & Theater Controls */}
        <div className="flex flex-col gap-1.5 p-1.5 rounded bg-dark-surface-container/85 backdrop-blur-md border border-dark-outline-variant">
          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              onClick={handlePrevScene}
              aria-label="Previous video clip"
              className="inline-flex items-center justify-center w-9 h-9 rounded text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                skip_previous
              </span>
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-dark-primary text-dark-on-primary hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReplayIntro}
              aria-label="Replay opening studio video"
              className="inline-flex items-center justify-center w-9 h-9 rounded text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                replay
              </span>
            </button>

            <button
              type="button"
              onClick={handleNextScene}
              aria-label="Next video clip"
              className="inline-flex items-center justify-center w-9 h-9 rounded text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                skip_next
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
              className="inline-flex items-center justify-center w-9 h-9 rounded text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {isMuted ? 'volume_off' : 'volume_up'}
              </span>
            </button>

            <div className="h-5 w-px bg-dark-outline-variant mx-1" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setTheaterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded font-label text-label-sm uppercase tracking-wider text-dark-on-surface hover:bg-dark-surface-container-high transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">
                open_in_full
              </span>
              <span>Theater View</span>
            </button>
          </div>

          {/* Interactive Seek Scrubber */}
          {!activeTrailerKey && !hasVideoError && (
            <div
              role="slider"
              tabIndex={0}
              aria-label="Video playback progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(videoDuration)}
              aria-valuenow={Math.round(videoProgress)}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                if (rect.width > 0) handleSeek((e.clientX - rect.left) / rect.width);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') handleSeek(Math.min(1, (videoProgress + 2) / videoDuration));
                if (e.key === 'ArrowLeft') handleSeek(Math.max(0, (videoProgress - 2) / videoDuration));
              }}
              className="h-1.5 w-full rounded-full bg-dark-surface-container-highest overflow-hidden cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              <div
                className="h-full bg-dark-primary transition-[width] duration-150 ease-linear"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Theater Modal */}
      {theaterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeScene.title} Theater Player`}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-gutter-md"
        >
          <div className="w-full max-w-5xl rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container flex flex-col">
            <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-dark-outline-variant">
              <div>
                <span className="font-mono text-mono-sm uppercase text-dark-primary">
                  CINEVERSE Theater Preview
                </span>
                <h3 className="font-headline text-title-lg text-dark-on-surface">
                  {activeScene.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTheaterOpen(false)}
                aria-label="Close theater player"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface hover:border-dark-primary cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="relative aspect-video bg-black">
              {activeTrailerKey ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeTrailerKey}?autoplay=1&rel=0`}
                  title={`${activeScene.title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              ) : (
                <video
                  key={`modal-${activeScene.videoUrl}`}
                  ref={modalVideoRef}
                  poster={activeScene.fallbackPoster}
                  autoPlay
                  controls
                  loop
                  playsInline
                  className="w-full h-full object-contain bg-black"
                >
                  <source src={activeScene.videoUrl} type="video/mp4" />
                </video>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md bg-dark-surface-container-low border-t border-dark-outline-variant">
              <div className="flex flex-wrap items-center gap-gutter-xs">
                {REEL_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    className={`px-3 py-1.5 rounded font-mono text-mono-sm transition-colors cursor-pointer ${
                      idx === sceneIndex
                        ? 'bg-dark-primary text-dark-on-primary'
                        : 'bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {idx === 0 ? '01 · Studio Intro' : `${String(idx + 1).padStart(2, '0')} · ${scene.title.split(' ')[0]}`}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setTheaterOpen(false);
                  onNavigate({ page: 'franchise', franchiseId: activeScene.franchiseId, tab: 'timeline' });
                }}
                className="px-gutter-lg py-2 rounded bg-dark-primary text-dark-on-primary font-label text-label-sm uppercase tracking-wider cursor-pointer"
              >
                Open Universe Timeline →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
