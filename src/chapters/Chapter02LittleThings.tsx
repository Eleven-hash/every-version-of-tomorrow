import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { BirthdayProfile } from '../profiles/types';
import { TiltCard } from '../components/TiltCard';

interface Chapter02LittleThingsProps {
  id: string;
  chapterNumber: string;
  data: NonNullable<BirthdayProfile['littleThings']>;
}

export function Chapter02LittleThings({
  id,
  chapterNumber,
  data,
}: Chapter02LittleThingsProps) {
  const [movieStage, setMovieStage] = useState<0 | 1 | 2>(0);
  const [revealedThoughts, setRevealedThoughts] = useState<Record<string, boolean>>({});

  const advanceMovieStage = () => {
    setMovieStage((prev) => (prev === 0 ? 1 : prev === 1 ? 2 : 0));
  };

  const toggleThought = (cardId: string) => {
    setRevealedThoughts((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  return (
    <section
      id={id}
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 bg-[#090609] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[#D2B58C]">
          <span>Chapter {chapterNumber}</span>
          <span className="h-px w-12 bg-[#641C35]" />
          <span>{data.chapterTitle}</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl text-[#EAE0D8] mt-5 leading-[1.06]">
          {data.heading}
          <span className="block italic text-[#D2B58C]">{data.highlightedHeading}</span>
        </h2>

        {(data.movieQuestion || data.photo) && (
          <div
            className={`mt-10 grid grid-cols-1 ${
              data.movieQuestion && data.photo ? 'lg:grid-cols-12 gap-8 items-center' : ''
            }`}
          >
            {data.movieQuestion && (
              <div
                className={`${
                  data.photo ? 'lg:col-span-7' : 'max-w-2xl'
                } glass-panel rounded-3xl p-7 sm:p-9 border border-[#641C35]/55`}
              >
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#D2B58C]">
                  {data.movieQuestion.eyebrow}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#EAE0D8] mt-2">
                  {data.movieQuestion.question}
                </h3>

                <button
                  type="button"
                  onClick={advanceMovieStage}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D2B58C]/50 bg-[#4A1026]/85 px-5 py-2.5 text-xs tracking-[0.18em] uppercase text-[#EAE0D8] hover:bg-[#641C35] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D2B58C]" />
                  <span>
                    {movieStage === 0
                      ? 'See Answer'
                      : movieStage === 1
                      ? 'One More Thought'
                      : 'Replay Moment'}
                  </span>
                </button>

                <AnimatePresence>
                  {movieStage >= 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="mt-6 pt-5 border-t border-[#956071]/25 space-y-3"
                    >
                      <p className="font-serif italic text-2xl sm:text-3xl text-[#D2B58C]">
                        {data.movieQuestion.answer}
                      </p>
                      <p className="text-sm text-[#EAE0D8]/80 leading-relaxed">
                        {data.movieQuestion.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {movieStage >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="mt-5 pt-4 border-t border-[#641C35]/45"
                    >
                      <p className="font-serif italic text-lg sm:text-xl text-[#EAE0D8]">
                        {data.movieQuestion.closingCaption}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {data.photo && (
              <div className="lg:col-span-5 flex justify-center">
                <TiltCard
                  maxTilt={6}
                  className="w-full max-w-[300px] rounded-2xl border border-[#641C35]/50 bg-[#1A0A11]/80 p-3 shadow-2xl"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#090609]">
                    <img
                      src={data.photo.src}
                      alt={data.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {data.photo.hiddenNote && (
                    <p className="mt-2.5 text-center font-serif italic text-xs text-[#D2B58C]/85">
                      “{data.photo.hiddenNote}”
                    </p>
                  )}
                </TiltCard>
              </div>
            )}
          </div>
        )}

        {data.thoughtCards && data.thoughtCards.length > 0 && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.thoughtCards.map((item) => {
              const isOpen = !!revealedThoughts[item.id];
              return (
                <TiltCard
                  key={item.id}
                  onClick={() => toggleThought(item.id)}
                  className="cursor-pointer glass-panel rounded-2xl p-6 border border-[#641C35]/35 hover:border-[#D2B58C]/55 transition-colors flex flex-col justify-between min-h-[145px]"
                >
                  <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#956071]">
                    <span>{item.tag}</span>
                    <span className="text-[#D2B58C]">{isOpen ? 'Revealed' : 'Tap'}</span>
                  </div>
                  <p className="font-serif text-xl sm:text-2xl text-[#EAE0D8] mt-2">
                    {item.prompt}
                  </p>
                  <p
                    className={`mt-2.5 text-xs sm:text-sm italic transition-all duration-300 ${
                      isOpen ? 'text-[#D2B58C] opacity-100' : 'text-[#956071]/70 opacity-80'
                    }`}
                  >
                    {isOpen ? item.surprise : 'Tap for the real thought...'}
                  </p>
                </TiltCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
