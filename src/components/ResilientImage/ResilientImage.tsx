import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackGradient?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackGradient = 'from-[#2D2A21] via-[#1F1B13] to-[#16130B]',
  fallbackIcon = 'theaters',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        aria-label={alt}
        className={`bg-gradient-to-br ${fallbackGradient} flex items-center justify-center ${className}`}
      >
        <span
          className="material-symbols-outlined text-4xl text-white/15 select-none"
          aria-hidden="true"
        >
          {fallbackIcon}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
