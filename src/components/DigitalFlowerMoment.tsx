import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { WebGLCanvasWrapper } from './WebGLCanvasWrapper';
import { FlowerForYou3D } from '../scenes/FlowerForYou3D';

interface DigitalFlowerMomentProps {
  photoSrc: string;
  photoAlt: string;
  hasWebGL: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function DigitalFlowerMoment({
  photoSrc,
  photoAlt,
  hasWebGL,
  isMobile,
  reducedMotion,
}: DigitalFlowerMomentProps) {
  const [bloomed, setBloomed] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const handleBloom = () => {
    setBloomed(true);
  };

  const handleReplay = () => {
    setBloomed(false);
    setRunKey((k) => k + 1);
    setTimeout(() => setBloomed(true), 80);
  };

  const fallback2D = (
    <div className="h-full w-full flex flex-col sm:flex-row items-center justify-center gap-6 p-6 bg-gradient-to-b from-[#0B0B0D] to-[#050506]">
      <div className="text-center space-y-2">
        <span className="inline-block rounded-full border border-[#F2B8C6]/45 px-3 py-1 text-[10px] tracking-[0.22em] uppercase text-[#F2B8C6]">
          for you
        </span>
        <p className="font-serif italic text-lg text-[#E2E4E9]">
          I love you · ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു · Je t’aime · Te amo · 愛してる
        </p>
      </div>
      {bloomed && (
        <div className="w-32 aspect-[3/4] rounded-xl overflow-hidden border border-[#E2E4E9]/35 shrink-0">
          <img src={photoSrc} alt={photoAlt} className="h-full w-full object-cover" />
        </div>
      )}
    </div>
  );

  return (
    <div className="mt-10 pt-8 border-t border-[var(--theme-wine-burgundy)]/45 flex flex-col items-center text-center">
      {/* 3D Reflective Surface Stage */}
      <div className="relative w-full h-[300px] sm:h-[360px] rounded-2xl border border-[var(--theme-champagne)]/20 bg-[#070709] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
        <WebGLCanvasWrapper
          key={runKey}
          hasWebGL={hasWebGL && !reducedMotion}
          fallback={fallback2D}
          className="h-full w-full"
        >
          <FlowerForYou3D
            photoSrc={photoSrc}
            isBloomed={bloomed}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </WebGLCanvasWrapper>

        {/* Small "for you" tag */}
        <div className="pointer-events-none absolute top-3.5 left-4 rounded-full border border-[#E2E4E9]/30 bg-[#09090B]/80 px-3 py-1 text-[10px] tracking-[0.22em] uppercase text-[#F5F5F7]">
          for you
        </div>

        {!bloomed && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
            <button
              type="button"
              onClick={handleBloom}
              className="inline-flex items-center gap-2 rounded-full border border-[#F2B8C6]/60 bg-[#141418]/90 px-6 py-2.5 text-xs tracking-[0.2em] uppercase text-[#F5F5F7] backdrop-blur-md hover:border-[#F2B8C6] hover:bg-[#1E1E24] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F2B8C6]" />
              <span>A flower for you</span>
            </button>
          </div>
        )}
      </div>

      {/* Revealed Line & Replay */}
      <AnimatePresence>
        {bloomed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.9, delay: 0.3 }}
            className="mt-6 max-w-md space-y-4"
          >
            <p className="font-serif italic text-xl sm:text-2xl text-[#F5F5F7] leading-relaxed">
              “A little bloom for you, because you’ve made so many of my days feel lighter.”
            </p>
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#8E929B] hover:text-[#F5F5F7] transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Replay bloom</span>
              </button>
              <button
                type="button"
                onClick={() => setBloomed(false)}
                className="text-[11px] tracking-[0.18em] uppercase text-[#8E929B] hover:text-[#F5F5F7] transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
