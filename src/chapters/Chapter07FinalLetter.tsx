import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, RotateCcw } from 'lucide-react';
import { FINAL_LETTER_PARAGRAPHS } from '../data/experienceData';
import { WebGLCanvasWrapper } from '../components/WebGLCanvasWrapper';
import { EnvelopeScene3D } from '../scenes/EnvelopeScene3D';

interface Chapter07FinalLetterProps {
  hasWebGL: boolean;
  reducedMotion: boolean;
  onReplay: () => void;
}

export function Chapter07FinalLetter({
  hasWebGL,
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
      id="chapter-07"
      className="relative min-h-screen w-full pt-20 pb-28 sm:py-28 px-5 sm:px-10 bg-gradient-to-b from-[#090609] via-[#1A0A11]/85 to-[#090609] overflow-hidden"
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-4 text-xs tracking-[0.28em] uppercase text-[#D2B58C]">
          <span>Chapter 07</span>
          <span className="h-px w-10 bg-[#641C35]" />
          <span>The Final Letter</span>
        </div>

        <div className="text-center mt-5">
          <h2 className="font-serif text-3xl sm:text-5xl text-[#EAE0D8] leading-[1.12]">
            Just one more thing before you go... <span className="inline-block">🤍</span>
          </h2>
          {!envelopeOpen && (
            <p className="mt-3 text-sm sm:text-base italic font-serif text-[#D2B58C]/90">
              A little something for you — open it.
            </p>
          )}
        </div>

        {/* Interactive Sealed 3D Envelope */}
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
          className={`mt-10 relative h-[300px] sm:h-[360px] w-full rounded-3xl border border-[#641C35]/55 bg-gradient-to-b from-[#30101D]/50 to-[#090609] overflow-hidden shadow-[0_24px_80px_rgba(9,6,9,0.9)] transition-all duration-500 ${
            !envelopeOpen
              ? 'cursor-pointer hover:border-[#D2B58C]/65 hover:shadow-[0_24px_90px_rgba(100,28,53,0.45)]'
              : ''
          }`}
        >
          <WebGLCanvasWrapper
            hasWebGL={hasWebGL}
            fallback={
              <div className="h-full w-full flex items-center justify-center">
                <div className="rounded-2xl border border-[#D2B58C]/40 bg-[#30101D]/80 px-10 py-8 text-center">
                  <MailOpen className="w-8 h-8 text-[#D2B58C] mx-auto mb-3" />
                  <p className="font-serif text-xl text-[#EAE0D8]">For Amala 🤍</p>
                </div>
              </div>
            }
            className="h-full w-full"
          >
            <EnvelopeScene3D isOpen={envelopeOpen} reducedMotion={reducedMotion} />
          </WebGLCanvasWrapper>

          {!envelopeOpen && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D2B58C]/55 bg-[#4A1026]/90 px-6 py-2.5 text-[11px] tracking-[0.22em] uppercase text-[#EAE0D8] backdrop-blur-md">
                <MailOpen className="w-3.5 h-3.5 text-[#D2B58C]" />
                <span>Tap to Open 💌</span>
              </span>
            </div>
          )}
        </div>

        {/* Comfortable Narrow Reading Column */}
        <AnimatePresence>
          {showLetter && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 mx-auto max-w-2xl rounded-3xl border border-[#641C35]/60 bg-gradient-to-b from-[#30101D]/55 via-[#1A0A11]/90 to-[#090609]/95 p-7 sm:p-12 shadow-[0_24px_80px_rgba(9,6,9,0.9)]"
            >
              <h3 className="font-serif text-2xl sm:text-3xl text-[#D2B58C] mb-8 pb-4 border-b border-[#641C35]/45">
                Just One More Thing... 🤍
              </h3>

              <div className="space-y-5 sm:space-y-6 font-serif text-[17px] sm:text-xl text-[#EAE0D8]/92 leading-[1.78]">
                {FINAL_LETTER_PARAGRAPHS.map((paragraph, i) => {
                  const isHighlight = paragraph.startsWith("I'm really glad it was you, Amala.");
                  const isClosing = i === FINAL_LETTER_PARAGRAPHS.length - 1;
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
                          ? 'border-l-2 border-[#D2B58C]/75 pl-5 py-1 text-[#EAE0D8] bg-[#4A1026]/25 rounded-r-xl'
                          : isClosing
                          ? 'pt-4 border-t border-[#641C35]/40 text-[#D2B58C] italic text-xl sm:text-2xl'
                          : isGreeting
                          ? 'text-xl sm:text-2xl text-[#EAE0D8] font-medium'
                          : ''
                      }
                    >
                      {paragraph}
                    </motion.p>
                  );
                })}
              </div>

              <div className="mt-10 pt-6 border-t border-[#641C35]/35 flex justify-center">
                <button
                  type="button"
                  onClick={onReplay}
                  className="inline-flex items-center gap-2 rounded-full border border-[#641C35] bg-[#1A0A11] px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-[#EAE0D8] hover:border-[#D2B58C] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#D2B58C]" />
                  <span>Replay Experience</span>
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
