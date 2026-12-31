import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, RotateCcw } from 'lucide-react';
import type { BirthdayProfile } from '../profiles/types';
import { WebGLCanvasWrapper } from '../components/WebGLCanvasWrapper';
import { EnvelopeScene3D } from '../scenes/EnvelopeScene3D';
import { DigitalFlowerMoment } from '../components/DigitalFlowerMoment';

interface Chapter07FinalLetterProps {
  id: string;
  chapterNumber: string;
  data: NonNullable<BirthdayProfile['finalLetter']>;
  theme?: BirthdayProfile['theme'];
  hasWebGL: boolean;
  isMobile?: boolean;
  reducedMotion: boolean;
  onReplay: () => void;
}

export function Chapter07FinalLetter({
  id,
  chapterNumber,
  data,
  theme,
  hasWebGL,
  isMobile = false,
  reducedMotion,
  onReplay,
}: Chapter07FinalLetterProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleOpenEnvelope = () => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);
    setTimeout(() => setShowLetter(true), reducedMotion ? 80 : 850);
  };

  return (
    <section
      id={id}
      className="relative min-h-screen w-full pt-20 pb-28 sm:py-28 px-5 sm:px-10 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--theme-black-cherry) 68%, transparent) 50%, transparent 100%)',
      }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-4 text-xs tracking-[0.28em] uppercase text-[var(--theme-champagne)]">
          <span>Chapter {chapterNumber}</span>
          <span className="h-px w-10 bg-[var(--theme-wine-burgundy)]" />
          <span>{data.chapterTitle}</span>
        </div>

        <div className="text-center mt-5">
          <h2 className="font-serif text-3xl sm:text-5xl text-[var(--theme-ivory)] leading-[1.12]">
            {data.envelopePrompt}
          </h2>
          {!envelopeOpen && (
            <p className="mt-3 text-sm sm:text-base italic font-serif text-[var(--theme-champagne)]/90">
              {data.envelopeSubprompt}
            </p>
          )}
        </div>

        <div
          onClick={handleOpenEnvelope}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenEnvelope();
            }
          }}
          role={envelopeOpen ? undefined : 'button'}
          tabIndex={envelopeOpen ? undefined : 0}
          aria-label={envelopeOpen ? 'Opened letter envelope' : 'Tap to open the letter'}
          className={`mt-10 relative h-[300px] sm:h-[360px] w-full rounded-3xl border border-[var(--theme-wine-burgundy)]/55 bg-gradient-to-b from-[var(--theme-dark-wine)]/50 to-[var(--theme-near-black)] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.9)] transition-all duration-500 ${
            !envelopeOpen
              ? 'cursor-pointer hover:border-[var(--theme-champagne)]/65'
              : ''
          }`}
        >
          <WebGLCanvasWrapper
            hasWebGL={hasWebGL}
            fallback={
              <div className="h-full w-full flex items-center justify-center">
                <div className="rounded-2xl border border-[var(--theme-champagne)]/40 bg-[var(--theme-dark-wine)]/80 px-10 py-8 text-center">
                  <MailOpen className="w-8 h-8 text-[var(--theme-champagne)] mx-auto mb-3" />
                  <p className="font-serif text-xl text-[var(--theme-ivory)]">{data.envelopeBadge}</p>
                </div>
              </div>
            }
            className="h-full w-full"
          >
            <EnvelopeScene3D isOpen={envelopeOpen} reducedMotion={reducedMotion} theme={theme} />
          </WebGLCanvasWrapper>

          {!envelopeOpen && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-champagne)]/55 bg-[var(--theme-deep-burgundy)]/90 px-6 py-2.5 text-[11px] tracking-[0.22em] uppercase text-[var(--theme-ivory)] backdrop-blur-md">
                <MailOpen className="w-3.5 h-3.5 text-[var(--theme-champagne)]" />
                <span>Tap to Open</span>
              </span>
            </div>
          )}
        </div>

        <AnimatePresence>
          {showLetter && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 mx-auto max-w-2xl rounded-3xl border border-[var(--theme-wine-burgundy)]/60 bg-gradient-to-b from-[var(--theme-dark-wine)]/55 via-[var(--theme-black-cherry)]/90 to-[var(--theme-near-black)]/95 p-7 sm:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8 pb-6 border-b border-[var(--theme-wine-burgundy)]/45">
                <h3 className="font-serif text-2xl sm:text-3xl text-[var(--theme-champagne)]">
                  {data.heading}
                </h3>
                {data.photo && (
                  <div className="w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden border border-[var(--theme-champagne)]/35 shrink-0 shadow-lg">
                    <img
                      src={data.photo.src}
                      alt={data.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-5 sm:space-y-6 font-serif text-[17px] sm:text-xl text-[var(--theme-ivory)]/92 leading-[1.78]">
                {data.paragraphs.map((paragraph, i) => {
                  const isHighlight = Boolean(
                    data.highlightPrefix && paragraph.startsWith(data.highlightPrefix)
                  );
                  const isClosing = i === data.paragraphs.length - 1;
                  const isGreeting = i === 0;

                  return (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        delay: reducedMotion ? 0 : Math.min(i * 0.08, 0.4),
                        duration: reducedMotion ? 0.1 : 0.75,
                      }}
                      className={
                        isHighlight
                          ? 'border-l-2 border-[var(--theme-champagne)]/75 pl-5 py-1 text-[var(--theme-ivory)] bg-[var(--theme-deep-burgundy)]/25 rounded-r-xl'
                          : isClosing
                          ? 'pt-4 border-t border-[var(--theme-wine-burgundy)]/40 text-[var(--theme-champagne)] italic text-xl sm:text-2xl'
                          : isGreeting
                          ? 'text-xl sm:text-2xl text-[var(--theme-ivory)] font-medium'
                          : ''
                      }
                    >
                      {paragraph}
                    </motion.p>
                  );
                })}
              </div>

              {!data.hideReplay && (
                <div className="mt-10 pt-6 border-t border-[var(--theme-wine-burgundy)]/35 flex justify-center">
                  <button
                    type="button"
                    onClick={onReplay}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-wine-burgundy)] bg-[var(--theme-black-cherry)] px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-[var(--theme-ivory)] hover:border-[var(--theme-champagne)] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[var(--theme-champagne)]" />
                    <span>{data.replayLabel || 'Replay Experience'}</span>
                  </button>
                </div>
              )}

              <DigitalFlowerMoment
                photoSrc={data.photo?.src || '/birthdays/nithya/nithya-06.jpeg'}
                photoAlt={data.photo?.alt || 'Portrait of Nithya'}
                hasWebGL={hasWebGL}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
              />
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
