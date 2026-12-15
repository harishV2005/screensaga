import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import type { Franchise } from '../../types/cineverse';

interface FranchiseIntroVideoProps {
  franchise: Franchise;
  className?: string;
}

export function FranchiseIntroVideo({
  franchise,
  className = '',
}: FranchiseIntroVideoProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoSrc = `/videos/intros/${franchise.id}.mp4`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <div
      className={`overflow-hidden bg-gradient-to-br ${franchise.fallbackGradient} ${className}`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}
