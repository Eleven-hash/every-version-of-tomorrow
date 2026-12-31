import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { BirthdayProfile, ThemePalette } from '../profiles/types';
import { MagneticButton } from '../components/MagneticButton';
import { WebGLCanvasWrapper } from '../components/WebGLCanvasWrapper';
import { OpeningScene3D } from '../scenes/OpeningScene3D';
import { TiltCard } from '../components/TiltCard';

interface Chapter00OpeningProps {
  data: BirthdayProfile['opening'];
  theme: ThemePalette;
  monochrome?: boolean;
  onEnter: () => void;
  hasWebGL: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function Chapter00Opening({
  data,
  theme,
  monochrome = false,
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
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ backgroundColor: theme.nearBlack }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full opacity-35 blur-[120px]"
        style={{
          background: `radial-gradient(circle, ${theme.wineBurgundy}a6 0%, ${theme.champagne}38 55%, transparent 75%)`,
        }}
      />
    </div>
  );

  const hasPhoto = Boolean(data.photo);

  return (
    <section
      id="chapter-00"
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[var(--theme-near-black)] px-5 sm:px-6 py-12 sm:py-16"
    >
      <WebGLCanvasWrapper
        hasWebGL={hasWebGL}
        fallback={fallback2D}
        alwaysMount
        className="absolute inset-0 pointer-events-none opacity-80"
      >
        <OpeningScene3D isMobile={isMobile} reducedMotion={reducedMotion} theme={theme} />
      </WebGLCanvasWrapper>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at center, transparent 20%, ${theme.nearBlack} 88%)`,
        }}
      />

      <div
        className={`relative z-10 max-w-5xl w-full mx-auto grid grid-cols-1 ${
          hasPhoto ? 'md:grid-cols-12 gap-8 lg:gap-12 items-center' : 'place-items-center text-center'
        }`}
      >
        {/* Visual Focus: Optional Opening Photograph */}
        {data.photo && (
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
              className="w-full max-w-[230px] sm:max-w-[290px] md:max-w-[330px] rounded-2xl border border-[var(--theme-wine-burgundy)]/65 bg-gradient-to-b from-[var(--theme-dark-wine)]/70 to-[var(--theme-black-cherry)]/95 p-2.5 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--theme-near-black)]">
                <img
                  src={data.photo.src}
                  alt={data.photo.alt}
                  className={`h-full w-full object-cover ${
                    monochrome ? 'grayscale contrast-[1.06]' : ''
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--theme-black-cherry)]/65 via-transparent to-transparent" />
              </div>
            </TiltCard>
          </motion.div>
        )}

        {/* Typography & Enter Experience */}
        <div
          className={
            hasPhoto
              ? 'md:col-span-7 text-center md:text-left flex flex-col items-center md:items-start'
              : 'max-w-3xl text-center flex flex-col items-center'
          }
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: stage >= 2 ? 1 : 0, y: stage >= 2 ? 0 : 16 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {data.eyebrow && (
              <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--theme-champagne)] mb-3">
                {data.eyebrow}
              </p>
            )}
            <h1 className="font-display text-fluid-hero font-normal uppercase text-[var(--theme-ivory)] tracking-wide">
              {data.headline}{' '}
              <span className="text-[var(--theme-champagne)]">{data.highlightedName}</span>
              {data.headlineSuffix ? ` ${data.headlineSuffix}` : ''}
            </h1>
            <p className="font-serif italic text-2xl sm:text-3xl text-[var(--theme-ivory)]/85 mt-4">
              {data.subheadline}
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
              ariaLabel={data.enterLabel || 'Enter the experience'}
              className="group relative inline-flex items-center gap-3.5 rounded-full border border-[var(--theme-champagne)]/55 bg-gradient-to-r from-[var(--theme-dark-wine)]/90 to-[var(--theme-deep-burgundy)]/90 px-8 py-4 text-xs sm:text-sm tracking-[0.24em] uppercase text-[var(--theme-ivory)] backdrop-blur-md shadow-[0_0_45px_rgba(0,0,0,0.65)] hover:border-[var(--theme-champagne)] transition-all duration-500"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--theme-champagne)] transition-transform duration-500 group-hover:rotate-45" />
              <span>{data.enterLabel || 'Enter the Experience'}</span>
              <ArrowRight className="w-4 h-4 text-[var(--theme-champagne)] transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
