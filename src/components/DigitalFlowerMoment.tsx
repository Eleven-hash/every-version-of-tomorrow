import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';

interface DigitalFlowerMomentProps {
  reducedMotion: boolean;
}

const DRIFTING_PETALS = [
  { id: 1, x: -72, delay: 0.2, dur: 5.5, rot: -25 },
  { id: 2, x: 64, delay: 1.1, dur: 6.2, rot: 35 },
  { id: 3, x: -24, delay: 2.0, dur: 5.8, rot: 18 },
  { id: 4, x: 28, delay: 2.8, dur: 6.5, rot: -32 },
];

export function DigitalFlowerMoment({ reducedMotion }: DigitalFlowerMomentProps) {
  const [bloomed, setBloomed] = useState(false);

  const handleBloom = () => {
    setBloomed(true);
  };

  const handleReplay = () => {
    setBloomed(false);
    setTimeout(() => setBloomed(true), 120);
  };

  return (
    <div className="mt-10 pt-8 border-t border-[var(--theme-wine-burgundy)]/45 flex flex-col items-center text-center">
      {/* Sparkling Beaded Bouquet Stage */}
      <div className="relative w-full max-w-[320px] h-[270px] flex items-center justify-center overflow-hidden rounded-2xl border border-[var(--theme-champagne)]/15 bg-gradient-to-b from-[#0B0B0D] to-[#050506]">
        {/* Soft radial spotlight behind bouquet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: bloomed ? 0.85 : 0.35,
            background:
              'radial-gradient(circle at 50% 45%, rgba(242, 184, 198, 0.16), rgba(226, 228, 233, 0.05) 45%, transparent 72%)',
          }}
        />

        {/* Slowly drifting pink petals after bloom (paused if reducedMotion) */}
        {bloomed &&
          !reducedMotion &&
          DRIFTING_PETALS.map((p) => (
            <motion.svg
              key={p.id}
              width="14"
              height="18"
              viewBox="0 0 14 18"
              initial={{ opacity: 0, y: -30, x: p.x, rotate: 0 }}
              animate={{
                opacity: [0, 0.75, 0.6, 0],
                y: [0, 120, 210],
                x: [p.x, p.x + 14, p.x - 8],
                rotate: [0, p.rot, p.rot * 1.8],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                repeatDelay: 2.2,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute top-4"
            >
              <path
                d="M7 1 C11 5, 13 11, 7 17 C1 11, 3 5, 7 1 Z"
                fill="#F2B8C6"
                fillOpacity="0.72"
              />
            </motion.svg>
          ))}

        {/* Original Beaded Rose Bouquet SVG */}
        <svg
          viewBox="0 0 240 230"
          className="relative z-10 w-56 h-56 overflow-visible"
          role="img"
          aria-label={
            bloomed
              ? 'Bloomed bouquet of delicate pearl-white, silver, and soft pink roses'
              : 'Closed silver and soft pink rosebud'
          }
        >
          <defs>
            <radialGradient id="pinkRoseGrad" cx="45%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#FADCE4" />
              <stop offset="55%" stopColor="#F2B8C6" />
              <stop offset="100%" stopColor="#C97E93" />
            </radialGradient>
            <radialGradient id="pearlGrad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#E2E4E9" />
              <stop offset="100%" stopColor="#9EA3AE" />
            </radialGradient>
          </defs>

          {/* Silver wirework stems */}
          <g stroke="#C8CBD2" strokeWidth="1.4" fill="none" strokeLinecap="round">
            <path d="M120 198 Q120 155 120 105" />
            <motion.path
              d="M120 185 Q100 150 86 116"
              initial={{ opacity: 0.35, scale: 0.7 }}
              animate={{
                opacity: bloomed ? 0.9 : 0.35,
                scale: bloomed ? 1 : 0.7,
              }}
              style={{ transformOrigin: '120px 185px' }}
              transition={{ duration: reducedMotion ? 0.1 : 1.0 }}
            />
            <motion.path
              d="M120 185 Q140 150 154 116"
              initial={{ opacity: 0.35, scale: 0.7 }}
              animate={{
                opacity: bloomed ? 0.9 : 0.35,
                scale: bloomed ? 1 : 0.7,
              }}
              style={{ transformOrigin: '120px 185px' }}
              transition={{ duration: reducedMotion ? 0.1 : 1.0 }}
            />
          </g>

          {/* Beaded silver & pearl leaves */}
          <motion.g
            initial={{ opacity: 0.45, scale: 0.85 }}
            animate={{ opacity: bloomed ? 0.95 : 0.45, scale: bloomed ? 1 : 0.85 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.9 }}
            style={{ transformOrigin: '120px 160px' }}
          >
            <path
              d="M118 158 Q92 146 84 128 Q106 134 118 158 Z"
              fill="none"
              stroke="#E2E4E9"
              strokeWidth="1.1"
            />
            <path
              d="M122 158 Q148 146 156 128 Q134 134 122 158 Z"
              fill="none"
              stroke="#E2E4E9"
              strokeWidth="1.1"
            />
            {/* Pearl beads along the wire leaves */}
            <circle cx="96" cy="139" r="2.2" fill="url(#pearlGrad)" />
            <circle cx="144" cy="139" r="2.2" fill="url(#pearlGrad)" />
            <circle cx="106" cy="148" r="1.8" fill="url(#pearlGrad)" />
            <circle cx="134" cy="148" r="1.8" fill="url(#pearlGrad)" />
          </motion.g>

          {/* Side Rose Left (blooms outward) */}
          <motion.g
            initial={{ opacity: 0, scale: 0.25, x: 24, y: 12 }}
            animate={{
              opacity: bloomed ? 1 : 0,
              scale: bloomed ? 1 : 0.25,
              x: bloomed ? 0 : 24,
              y: bloomed ? 0 : 12,
            }}
            transition={{
              duration: reducedMotion ? 0.1 : 1.15,
              delay: bloomed ? 0.15 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: '86px 112px' }}
          >
            <circle cx="86" cy="112" r="18" fill="url(#pinkRoseGrad)" opacity="0.92" />
            <path
              d="M74 110 C78 96, 94 96, 98 110 C92 122, 80 122, 74 110 Z"
              fill="#FADCE4"
              opacity="0.7"
            />
            <circle cx="86" cy="112" r="5" fill="#C97E93" opacity="0.75" />
            <circle cx="72" cy="100" r="2" fill="url(#pearlGrad)" />
          </motion.g>

          {/* Side Rose Right (blooms outward) */}
          <motion.g
            initial={{ opacity: 0, scale: 0.25, x: -24, y: 12 }}
            animate={{
              opacity: bloomed ? 1 : 0,
              scale: bloomed ? 1 : 0.25,
              x: bloomed ? 0 : -24,
              y: bloomed ? 0 : 12,
            }}
            transition={{
              duration: reducedMotion ? 0.1 : 1.15,
              delay: bloomed ? 0.22 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: '154px 112px' }}
          >
            <circle cx="154" cy="112" r="18" fill="url(#pinkRoseGrad)" opacity="0.92" />
            <path
              d="M142 110 C146 96, 162 96, 166 110 C160 122, 148 122, 142 110 Z"
              fill="#FADCE4"
              opacity="0.7"
            />
            <circle cx="154" cy="112" r="5" fill="#C97E93" opacity="0.75" />
            <circle cx="168" cy="100" r="2" fill="url(#pearlGrad)" />
          </motion.g>

          {/* Center Rose — transitions from closed bud to full dimensional bloom */}
          <motion.g
            animate={{ scale: bloomed ? 1.12 : 0.52 }}
            transition={{ duration: reducedMotion ? 0.1 : 1.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '120px 95px' }}
          >
            {/* Outer petals */}
            <motion.ellipse
              cx="104"
              cy="94"
              rx="18"
              ry="24"
              fill="url(#pinkRoseGrad)"
              animate={{ rotate: bloomed ? -24 : -4 }}
              transition={{ duration: reducedMotion ? 0.1 : 1.2 }}
              style={{ transformOrigin: '120px 104px' }}
            />
            <motion.ellipse
              cx="136"
              cy="94"
              rx="18"
              ry="24"
              fill="url(#pinkRoseGrad)"
              animate={{ rotate: bloomed ? 24 : 4 }}
              transition={{ duration: reducedMotion ? 0.1 : 1.2 }}
              style={{ transformOrigin: '120px 104px' }}
            />
            {/* Core rose */}
            <circle cx="120" cy="92" r="20" fill="url(#pinkRoseGrad)" />
            <path
              d="M106 88 C110 74, 130 74, 134 88 C128 102, 112 102, 106 88 Z"
              fill="#FADCE4"
              opacity="0.85"
            />
            <path
              d="M113 90 C116 82, 124 82, 127 90 C123 96, 117 96, 113 90 Z"
              fill="#D98BA0"
              opacity="0.7"
            />
          </motion.g>

          {/* Pearl & Silver Sprigs / Sparkle Beads */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: bloomed ? 1 : 0.3 }}
            transition={{ duration: reducedMotion ? 0.1 : 1.0, delay: bloomed ? 0.35 : 0 }}
          >
            <circle cx="102" cy="64" r="2.6" fill="url(#pearlGrad)" />
            <circle cx="138" cy="64" r="2.6" fill="url(#pearlGrad)" />
            <circle cx="120" cy="54" r="3" fill="url(#pearlGrad)" />
            <circle cx="70" cy="86" r="2" fill="url(#pearlGrad)" />
            <circle cx="170" cy="86" r="2" fill="url(#pearlGrad)" />
          </motion.g>

          {/* Small "for you" tag tied to stem */}
          <motion.g
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: bloomed ? 1 : 0, y: bloomed ? 0 : 6 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.8, delay: bloomed ? 0.45 : 0 }}
          >
            <line x1="120" y1="184" x2="146" y2="194" stroke="#C8CBD2" strokeWidth="1" />
            <rect
              x="145"
              y="186"
              width="48"
              height="18"
              rx="4"
              fill="#141418"
              stroke="#E2E4E9"
              strokeWidth="0.9"
            />
            <text
              x="169"
              y="198"
              textAnchor="middle"
              fill="#F5F5F7"
              fontSize="8.5"
              fontFamily="Cormorant Garamond, serif"
              fontStyle="italic"
              letterSpacing="0.8"
            >
              for you
            </text>
          </motion.g>
        </svg>
      </div>

      {/* Controls & Revealed Line */}
      <AnimatePresence mode="wait">
        {!bloomed ? (
          <motion.div
            key="closed-cta"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-5"
          >
            <button
              type="button"
              onClick={handleBloom}
              className="inline-flex items-center gap-2 rounded-full border border-[#F2B8C6]/55 bg-[#141418] px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-[#F5F5F7] hover:border-[#F2B8C6] hover:bg-[#1E1E24] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F2B8C6]" />
              <span>A flower for you</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="bloomed-note"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.9, delay: 0.3 }}
            className="mt-6 max-w-md space-y-4"
          >
            <p className="font-serif italic text-xl sm:text-2xl text-[#F5F5F7] leading-relaxed">
              “A little bloom for you, because you’ve made so many of my days feel lighter.”
            </p>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#8E929B] hover:text-[#F5F5F7] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay bloom</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
