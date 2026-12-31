import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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
      setTimeout(() => setStage(1), 200),
      setTimeout(() => setStage(2), 750),
      setTimeout(() => setStage(3), 1350),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  const fallback2D = (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ backgroundColor: theme.nearBlack }}
    >
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: `radial-gradient(circle, ${theme.champagne}33 0%, ${theme.deepBurgundy}44 55%, transparent 75%)`,
        }}
      />
    </div>
  );

  const hasPhoto = Boolean(data.photo);

  return (
    <section
      id="chapter-00"
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[var(--theme-near-black)] px-5 sm:px-8 lg:pl-12 lg:pr-56 py-14 sm:py-20"
    >
      <WebGLCanvasWrapper
        hasWebGL={hasWebGL}
        fallback={fallback2D}
        alwaysMount
        className="absolute inset-0 pointer-events-none opacity-75"
      >
        <OpeningScene3D isMobile={isMobile} reducedMotion={reducedMotion} theme={theme} />
      </WebGLCanvasWrapper>

      {/* Soft spotlight & vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 38% 50%, rgba(255,255,255,0.04) 0%, transparent 45%), radial-gradient(circle at center, transparent 22%, ${theme.nearBlack} 90%)`,
        }}
      />

      {/* Restrained engraved hairline frame + delicate moon & star accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 lg:right-52 rounded-3xl border border-[var(--theme-champagne)]/12"
      >
        {/* Top-left delicate crescent moon & star */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className="absolute -top-3.5 left-8 text-[var(--theme-champagne)]/65 bg-[var(--theme-near-black)] px-1"
        >
          <path
            d="M16.5 6.5A6.5 6.5 0 1 0 21.5 17.5A5.2 5.2 0 1 1 16.5 6.5Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M21 7.5L21.6 9.1L23.2 9.7L21.6 10.3L21 11.9L20.4 10.3L18.8 9.7L20.4 9.1L21 7.5Z"
            fill="currentColor"
          />
        </svg>

        {/* Bottom-right four-point star */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          className="absolute -bottom-2.5 right-10 text-[var(--theme-champagne)]/55 bg-[var(--theme-near-black)] px-0.5"
        >
          <path
            d="M9 1L10.4 7.6L17 9L10.4 10.4L9 17L7.6 10.4L1 9L7.6 7.6L9 1Z"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div
        className={`relative z-10 max-w-5xl w-full mx-auto grid grid-cols-1 ${
          hasPhoto
            ? 'md:grid-cols-12 gap-8 lg:gap-14 items-center'
            : 'place-items-center text-center'
        }`}
      >
        {/* Hero Photograph — preserved in original natural color */}
        {data.photo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{
              opacity: stage >= 1 ? 1 : 0,
              scale: stage >= 1 ? 1 : 0.95,
              y: stage >= 1 ? 0 : 18,
            }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 flex justify-center"
          >
            <TiltCard
              maxTilt={5}
              className="w-full max-w-[240px] sm:max-w-[300px] md:max-w-[330px] rounded-2xl border border-[var(--theme-champagne)]/25 bg-[var(--theme-black-cherry)]/95 p-2.5 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--theme-near-black)]">
                <img
                  src={data.photo.src}
                  alt={data.photo.alt}
                  className={`h-full w-full object-cover ${
                    monochrome ? 'grayscale contrast-[1.06]' : ''
                  }`}
                />
              </div>
            </TiltCard>
          </motion.div>
        )}

        {/* Clear Focal Point: Title, Tribute & Enter Button */}
        <div
          className={
            hasPhoto
              ? 'md:col-span-7 text-center md:text-left flex flex-col items-center md:items-start'
              : 'max-w-3xl text-center flex flex-col items-center'
          }
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: stage >= 2 ? 1 : 0, y: stage >= 2 ? 0 : 14 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {data.eyebrow && (
              <p className="text-[11px] tracking-[0.3em] uppercase text-[var(--theme-champagne)] mb-4">
                {data.eyebrow}
              </p>
            )}

            <h1 className="font-display text-fluid-hero font-normal uppercase text-white tracking-[0.06em] drop-shadow-[0_2px_24px_rgba(0,0,0,0.85)]">
              {data.headline}{' '}
              <span className="block sm:inline text-[var(--theme-champagne)]">
                {data.highlightedName}
              </span>
              {data.headlineSuffix ? ` ${data.headlineSuffix}` : ''}
            </h1>

            <div className="h-px w-20 my-5 mx-auto md:mx-0 bg-gradient-to-r from-[var(--theme-champagne)]/70 via-[var(--theme-champagne)]/30 to-transparent" />

            <p className="font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] text-[#F5F5F7]/95 leading-relaxed max-w-xl">
              {data.subheadline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9"
          >
            <MagneticButton
              onClick={onEnter}
              ariaLabel={data.enterLabel || 'Enter the experience'}
              className="group relative inline-flex items-center gap-3.5 rounded-full border border-[var(--theme-champagne)]/60 bg-[var(--theme-black-cherry)]/90 px-8 py-3.5 text-xs sm:text-sm tracking-[0.24em] uppercase text-white backdrop-blur-md shadow-[0_0_35px_rgba(255,255,255,0.08)] hover:border-white hover:bg-[var(--theme-dark-wine)] transition-all duration-500"
            >
              <span className="text-[10px] text-[var(--theme-champagne)]">✦</span>
              <span>{data.enterLabel || 'Enter'}</span>
              <ArrowRight className="w-4 h-4 text-[var(--theme-champagne)] transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
