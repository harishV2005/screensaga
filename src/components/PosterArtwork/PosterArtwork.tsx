import { useEffect, useState } from 'react';
import { POSTER_CATALOG } from '../../data/posterCatalog';
import type { ContentItem, Franchise } from '../../types/cineverse';

interface PosterArtworkProps {
  item: ContentItem;
  franchise: Franchise;
  posterUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function PosterArtwork({
  item,
  franchise,
  posterUrl,
  size = 'md',
  className = '',
}: PosterArtworkProps) {
  const [imgError, setImgError] = useState(false);
  const effectiveUrl = posterUrl || item.posterPath || POSTER_CATALOG[item.id];

  useEffect(() => {
    setImgError(false);
  }, [effectiveUrl]);

  if (effectiveUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden rounded border border-dark-outline-variant bg-dark-surface-container-lowest shadow-md ${className}`}>
        <img
          src={effectiveUrl}
          alt={`${item.title} poster`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const padding = size === 'sm' ? 'p-3' : size === 'lg' ? 'p-6' : 'p-4';
  const titleSize =
    size === 'sm' ? 'text-sm leading-tight' : size === 'lg' ? 'text-2xl leading-snug' : 'text-base leading-snug';

  return (
    <div
      className={`relative overflow-hidden rounded border ${franchise.theme.borderAccent} bg-gradient-to-br ${franchise.fallbackGradient} flex flex-col justify-between ${padding} ${className}`}
    >
      {/* Subtle geometric poster framing */}
      <div
        className="pointer-events-none absolute inset-2 rounded-sm border border-white/10"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between gap-2 text-white/70">
        <span className="font-mono text-[10px] uppercase tracking-widest truncate">
          {franchise.shortName}
        </span>
        <span className="material-symbols-outlined text-base" style={{ color: franchise.theme.accentHex }} aria-hidden="true">
          {franchise.logoIcon}
        </span>
      </div>

      <div className="relative my-auto py-2">
        <div
          className="w-6 h-0.5 mb-2 rounded-full"
          style={{ backgroundColor: franchise.theme.accentHex }}
          aria-hidden="true"
        />
        <p className={`font-headline font-bold text-white text-balance ${titleSize}`}>
          {item.title}
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-2 pt-2 border-t border-white/10 font-mono text-[10px] text-white/65 tabular-nums">
        <span>{item.releaseYear}</span>
        <span className="truncate">{item.mediaType}</span>
      </div>
    </div>
  );
}
