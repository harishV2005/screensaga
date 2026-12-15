import { motion, useReducedMotion } from 'motion/react';
import type { FranchiseId } from '../../types/cineverse';

interface FranchiseAmbientProps {
  franchiseId: FranchiseId;
}

export function FranchiseAmbient({ franchiseId }: FranchiseAmbientProps) {
  const prefersReducedMotion = useReducedMotion();

  if (franchiseId === 'fast-furious') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Neon speed lines */}
        <div className="absolute inset-x-0 bottom-14 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-10 h-px bg-gradient-to-r from-transparent via-[#EA580C]/60 to-transparent" />
        {/* Animated sports car silhouette gliding across hero track */}
        {!prefersReducedMotion && (
          <motion.div
            initial={{ x: '-20vw', opacity: 0 }}
            animate={{ x: '115vw', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
            className="absolute bottom-8 left-0 flex items-center gap-2"
          >
            <div className="h-1 w-28 rounded-full bg-gradient-to-r from-transparent via-[#06B6D4] to-[#EA580C] blur-[1px]" />
            <svg width="118" height="36" viewBox="0 0 118 36" fill="none" className="drop-shadow-[0_0_12px_rgba(6,182,212,0.55)]">
              <path
                d="M8 24L18 16L36 10L68 9L92 15L110 19L112 24H98C98 20.5 94.5 18 91 18C87.5 18 84 20.5 84 24H36C36 20.5 32.5 18 29 18C25.5 18 22 20.5 22 24H8Z"
                fill="#181820"
                stroke="#06B6D4"
                strokeWidth="1.5"
              />
              <circle cx="29" cy="24" r="5" fill="#0F172A" stroke="#EA580C" strokeWidth="1.5" />
              <circle cx="91" cy="24" r="5" fill="#0F172A" stroke="#EA580C" strokeWidth="1.5" />
              <circle cx="109" cy="20" r="2" fill="#06B6D4" />
            </svg>
          </motion.div>
        )}
      </div>
    );
  }

  if (franchiseId === 'mcu') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Arc-reactor inspired geometric radial rings */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full border border-[#EAB308]/15 flex items-center justify-center"
        >
          <div className="w-[300px] h-[300px] rounded-full border border-dashed border-[#B91C1C]/35 flex items-center justify-center">
            <div className="w-[180px] h-[180px] rounded-full border border-[#EAB308]/25 bg-radial from-[#EAB308]/10 to-transparent" />
          </div>
        </motion.div>
      </div>
    );
  }

  if (franchiseId === 'harry-potter') {
    const embers = [
      { left: '15%', top: '25%', delay: 0 },
      { left: '38%', top: '65%', delay: 1.2 },
      { left: '62%', top: '30%', delay: 0.6 },
      { left: '78%', top: '55%', delay: 1.8 },
      { left: '88%', top: '20%', delay: 0.4 },
    ];
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {embers.map((e, idx) => (
          <motion.span
            key={idx}
            style={{ left: e.left, top: e.top }}
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [-8, -28, -8], opacity: [0.2, 0.85, 0.2], scale: [0.9, 1.2, 0.9] }
            }
            transition={{ duration: 4.5 + idx * 0.5, repeat: Infinity, delay: e.delay, ease: 'easeInOut' }}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#F2CA50] shadow-[0_0_10px_#F2CA50]"
          />
        ))}
      </div>
    );
  }

  if (franchiseId === 'star-wars') {
    const stars = [
      { left: '12%', top: '22%', size: 2 },
      { left: '28%', top: '42%', size: 1.5 },
      { left: '54%', top: '18%', size: 2 },
      { left: '72%', top: '35%', size: 2.5 },
      { left: '84%', top: '60%', size: 1.5 },
      { left: '91%', top: '25%', size: 2 },
    ];
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {stars.map((s, idx) => (
          <motion.span
            key={idx}
            style={{ left: s.left, top: s.top, width: s.size * 2, height: s.size * 2 }}
            animate={prefersReducedMotion ? undefined : { opacity: [0.25, 0.95, 0.25] }}
            transition={{ duration: 2.8 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-full bg-white shadow-[0_0_6px_rgba(191,205,255,0.8)]"
          />
        ))}
      </div>
    );
  }

  if (franchiseId === 'pirates') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: [0, 12, -8, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-12 top-10 w-44 h-44 rounded-full border border-[#F2CA50]/15 flex items-center justify-center opacity-50"
        >
          <span className="material-symbols-outlined text-7xl text-[#F2CA50]/25">explore</span>
        </motion.div>
      </div>
    );
  }

  if (franchiseId === 'monsterverse' || franchiseId === 'jurassic') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: [-20, 20, -20], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/50 via-[#D97706]/5 to-transparent"
        />
      </div>
    );
  }

  return null;
}
