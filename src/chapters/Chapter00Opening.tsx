import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { OPENING_PHOTO } from '../data/experienceData';
import { MagneticButton } from '../components/MagneticButton';
import { WebGLCanvasWrapper } from '../components/WebGLCanvasWrapper';
import { OpeningScene3D } from '../scenes/OpeningScene3D';
import { TiltCard } from '../components/TiltCard';

interface Chapter00OpeningProps {
  onEnter: () => void;
  hasWebGL: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function Chapter00Opening({
  onEnter,
  hasWebGL,
  isMobile,
  reducedMotion,
}: Chapter00OpeningProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setStage(3);
      return;
    }
    const timers = [
      setTimeout(() => setStage(1), 250),
      setTimeout(() => setStage(2), 900),
      setTimeout(() => setStage(3), 1600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  const fallback2D = (
    <div className="absolute inset-0 bg-[#090609] overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full opacity-35 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(100,28,53,0.65) 0%, rgba(210,181,140,0.22) 55%, transparent 75%)',
        }}
      />
    </div>
  );

  return (
    <section
      id="chapter-00"
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#090609] px-5 sm:px-6 py-12 sm:py-16"
    >
      <WebGLCanvasWrapper
        hasWebGL={hasWebGL}
        fallback={fallback2D}
        alwaysMount
        className="absolute inset-0 pointer-events-none opacity-80"
      >
        <OpeningScene3D isMobile={isMobile} reducedMotion={reducedMotion} />
      </WebGLCanvasWrapper>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#090609_88%)]"
      />

      <div className="relative z-10 max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual Focus: Photograph 1 of Amala */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{
            opacity: stage >= 1 ? 1 : 0,
            scale: stage >= 1 ? 1 : 0.94,
            y: stage >= 1 ? 0 : 18,
          }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 flex justify-center"
        >
          <TiltCard
            maxTilt={6}
            className="w-full max-w-[230px] sm:max-w-[290px] md:max-w-[330px] rounded-2xl border border-[#641C35]/60 bg-gradient-to-b from-[#30101D]/60 to-[#1A0A11]/90 p-2.5 sm:p-3 shadow-[0_30px_90px_rgba(100,28,53,0.45)]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#090609]">
              <img
                src={OPENING_PHOTO.src}
                alt="Amala"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0A11]/60 via-transparent to-transparent" />
            </div>
          </TiltCard>
        </motion.div>

        {/* Typography & Enter Experience */}
        <div className="md:col-span-7 text-center md:text-left flex flex-col items-center md:items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: stage >= 2 ? 1 : 0, y: stage >= 2 ? 0 : 16 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#D2B58C] mb-3">
              December 13, 2026 · ✨🎀
            </p>
            <h1 className="font-display text-fluid-hero font-normal uppercase text-[#EAE0D8] tracking-wide">
              HAPPY 18TH BIRTHDAY,{' '}
              <span className="text-[#D2B58C]">AMALA!</span> 🎂🥂
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#EAE0D8]/85 mt-4">
              A little something for you. ❤️✨
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 14 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9"
          >
            <MagneticButton
              onClick={onEnter}
              ariaLabel="Enter the experience"
              className="group relative inline-flex items-center gap-3.5 rounded-full border border-[#D2B58C]/55 bg-gradient-to-r from-[#30101D]/90 to-[#4A1026]/90 px-8 py-4 text-xs sm:text-sm tracking-[0.24em] uppercase text-[#EAE0D8] backdrop-blur-md shadow-[0_0_45px_rgba(100,28,53,0.45)] hover:border-[#D2B58C] hover:shadow-[0_0_60px_rgba(100,28,53,0.75)] transition-all duration-500"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D2B58C] transition-transform duration-500 group-hover:rotate-45" />
              <span>Enter the Experience</span>
              <ArrowRight className="w-4 h-4 text-[#D2B58C] transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
