import { useState } from 'react';
import type { Franchise } from '../../types/cineverse';

interface FranchiseArtworkProps {
  franchise: Franchise;
  className?: string;
  imageClassName?: string;
}

function CustomUniverseIllustration({ franchise }: { franchise: Franchise }) {
  switch (franchise.id) {
    case 'james-bond':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1F242E] via-[#12151C] to-[#08090C] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-85" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="bond-spot" cx="65%" cy="42%" r="52%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.32" />
                <stop offset="55%" stopColor="#94A3B8" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#08090C" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#bond-spot)" />
            <circle cx="260" cy="126" r="115" fill="none" stroke="#94A3B8" strokeOpacity="0.22" strokeWidth="1.5" />
            <circle cx="260" cy="126" r="88" fill="none" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="12 8" />
            <circle cx="260" cy="126" r="60" fill="none" stroke="#E2E8F0" strokeOpacity="0.28" strokeWidth="2" />
            <circle cx="260" cy="126" r="34" fill="#0E1014" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="2" />
            <path d="M145 20 Q260 72 375 20 M145 232 Q260 180 375 232 M130 126 L200 126 M320 126 L390 126" stroke="#94A3B8" strokeOpacity="0.22" strokeWidth="1.2" fill="none" />
            <path d="M260 105 L268 122 L285 126 L268 130 L260 147 L252 130 L235 126 L252 122 Z" fill="#D4AF37" fillOpacity="0.65" />
          </svg>
        </div>
      );

    case 'x-men':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F] via-[#101C2E] to-[#080D16] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="xmen-glow" cx="65%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#080D16" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#xmen-glow)" />
            <circle cx="265" cy="130" r="102" fill="none" stroke="#93C5FD" strokeOpacity="0.22" strokeWidth="1.5" />
            <circle cx="265" cy="130" r="78" fill="#0C1420" fillOpacity="0.7" stroke="#94A3B8" strokeOpacity="0.55" strokeWidth="5" />
            <path d="M214 79 L316 181 M316 79 L214 181" stroke="#CBD5E1" strokeWidth="18" strokeLinecap="round" strokeOpacity="0.82" />
            <path d="M214 79 L316 181 M316 79 L214 181" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.65" />
            <circle cx="265" cy="130" r="78" fill="none" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="6 6" />
          </svg>
        </div>
      );

    case 'fast-furious':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B120C] via-[#131522] to-[#0B0C12] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-95" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="ff-road" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EA580C" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0B0C12" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#ff-road)" />
            {/* Speedometer & Neon Trails */}
            <path d="M20 205 L380 120" stroke="#06B6D4" strokeWidth="3" strokeOpacity="0.7" />
            <path d="M10 220 L390 135" stroke="#EA580C" strokeWidth="2.5" strokeOpacity="0.75" />
            <path d="M40 232 L360 155" stroke="#06B6D4" strokeWidth="1.2" strokeOpacity="0.45" />
            <circle cx="290" cy="115" r="70" fill="none" stroke="#06B6D4" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="8 6" />
            <path d="M235 148 A64 64 0 1 1 345 148" fill="none" stroke="#EA580C" strokeOpacity="0.55" strokeWidth="4" />
            {/* Sports car silhouette */}
            <path d="M135 168 L168 145 L212 130 L272 128 L314 143 L342 153 L345 168 Z" fill="#181820" stroke="#06B6D4" strokeWidth="2" />
            <circle cx="182" cy="168" r="14" fill="#0B0C12" stroke="#EA580C" strokeWidth="2.5" />
            <circle cx="305" cy="168" r="14" fill="#0B0C12" stroke="#EA580C" strokeWidth="2.5" />
          </svg>
        </div>
      );

    case 'jurassic':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#14532D] via-[#132619] to-[#09120D] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="jp-amber" cx="68%" cy="42%" r="50%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
                <stop offset="60%" stopColor="#D97706" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#09120D" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#jp-amber)" />
            <circle cx="272" cy="124" r="78" fill="#0C1510" fillOpacity="0.65" stroke="#D97706" strokeWidth="4" strokeOpacity="0.7" />
            <circle cx="272" cy="124" r="68" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.4" />
            {/* Prehistoric T-Rex skull / crest silhouette */}
            <path d="M235 108 Q255 82 296 86 Q315 90 318 106 L295 112 L308 124 L276 128 L266 146 L246 146 L252 126 Z" fill="#F59E0B" fillOpacity="0.82" />
            {/* Jungle ferns */}
            <path d="M0 280 Q75 180 140 280 M40 290 Q120 155 185 290 M310 290 Q355 200 400 280" fill="#08120B" fillOpacity="0.85" />
          </svg>
        </div>
      );

    case 'middle-earth':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#78350F] via-[#271F14] to-[#110E0A] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="me-sun" cx="65%" cy="38%" r="48%">
                <stop offset="0%" stopColor="#F2CA50" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#110E0A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#me-sun)" />
            {/* Glowing Ring Halo */}
            <circle cx="265" cy="112" r="56" fill="none" stroke="#F2CA50" strokeWidth="7" strokeOpacity="0.78" />
            <circle cx="265" cy="112" r="56" fill="none" stroke="#FEF3C7" strokeWidth="1.5" strokeOpacity="0.65" />
            {/* Misty Mountains */}
            <path d="M0 245 L75 145 L138 205 L215 118 L285 198 L345 142 L400 225 L400 300 L0 300 Z" fill="#18130D" fillOpacity="0.9" />
            <path d="M120 265 L205 170 L270 225 L340 168 L400 250 L400 300 L120 300 Z" fill="#0F0C08" fillOpacity="0.92" />
          </svg>
        </div>
      );

    case 'transformers':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1D4ED8] via-[#131C2E] to-[#0A0F1A] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="tf-core" cx="68%" cy="42%" r="50%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.55" />
                <stop offset="55%" stopColor="#2563EB" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0A0F1A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#tf-core)" />
            {/* Cybertronian Matrix & Geometric Armor */}
            <polygon points="270,58 335,96 335,168 270,206 205,168 205,96" fill="#0C111B" fillOpacity="0.75" stroke="#60A5FA" strokeWidth="2.5" strokeOpacity="0.75" />
            <polygon points="270,84 312,108 312,156 270,180 228,156 228,108" fill="none" stroke="#EA580C" strokeWidth="2" strokeOpacity="0.7" />
            <circle cx="270" cy="132" r="22" fill="#3B82F6" fillOpacity="0.75" stroke="#BFDBFE" strokeWidth="2" />
            <path d="M140 132 L205 132 M335 132 L395 132 M270 20 L270 58 M270 206 L270 265" stroke="#60A5FA" strokeOpacity="0.35" strokeWidth="2" />
          </svg>
        </div>
      );

    case 'mission-impossible':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#7F1D1D] via-[#241316] to-[#0E090A] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="mi-laser" cx="68%" cy="42%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0E090A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#mi-laser)" />
            {/* Tactical Laser Grid & Fuse */}
            <path d="M0 90 L400 185 M0 165 L400 75 M110 0 L320 300" stroke="#EF4444" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="275" cy="126" r="64" fill="none" stroke="#FCA5A5" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="16 6" />
            <circle cx="275" cy="126" r="36" fill="none" stroke="#EF4444" strokeOpacity="0.75" strokeWidth="2" />
            <path d="M275 50 L275 82 M275 170 L275 202 M199 126 L231 126 M319 126 L351 126" stroke="#FCA5A5" strokeWidth="2" strokeOpacity="0.7" />
            <circle cx="275" cy="126" r="7" fill="#FBBF24" />
          </svg>
        </div>
      );

    case 'pirates':
      return (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0E7490] via-[#102933] to-[#081014] overflow-hidden">
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover opacity-90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id="pir-compass" cx="68%" cy="38%" r="52%">
                <stop offset="0%" stopColor="#F2CA50" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#06B6D4" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#081014" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="300" fill="url(#pir-compass)" />
            {/* Compass Rose */}
            <circle cx="275" cy="108" r="54" fill="none" stroke="#F2CA50" strokeOpacity="0.45" strokeWidth="2" />
            <path d="M275 44 L285 98 L339 108 L285 118 L275 172 L265 118 L211 108 L265 98 Z" fill="#F2CA50" fillOpacity="0.45" />
            {/* Galleon Silhouette & Ocean Waves */}
            <path d="M165 182 L335 182 L315 212 L185 212 Z" fill="#0B1418" stroke="#F2CA50" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M225 182 L225 105 Q255 128 248 168 L225 168 M272 182 L272 95 Q306 122 298 168 L272 168" fill="#172B33" stroke="#94A3B8" strokeOpacity="0.55" strokeWidth="1.5" />
            <path d="M0 225 Q65 210 130 225 T260 225 T400 225 L400 300 L0 300 Z" fill="#081217" fillOpacity="0.9" />
          </svg>
        </div>
      );

    default:
      return (
        <div className={`absolute inset-0 bg-gradient-to-br ${franchise.fallbackGradient}`} />
      );
  }
}

export function FranchiseArtwork({
  franchise,
  className = 'absolute inset-0 w-full h-full',
  imageClassName = 'w-full h-full object-cover',
}: FranchiseArtworkProps) {
  const [failed, setFailed] = useState(false);

  if (franchise.heroImage && !failed) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={franchise.heroImage}
          alt={`${franchise.name} artwork`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={imageClassName}
        />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <CustomUniverseIllustration franchise={franchise} />
    </div>
  );
}
