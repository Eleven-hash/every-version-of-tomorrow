import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import type { BirthdayProfile } from '../profiles/types';
import { TiltCard } from '../components/TiltCard';

const EDITORIAL_POSITIONS = [
  'md:col-span-5 md:mt-0',
  'md:col-span-4 md:mt-12',
  'md:col-span-3 md:mt-4',
  'md:col-span-4 md:-mt-2',
  'md:col-span-5 md:mt-10',
  'md:col-span-3 md:mt-2',
  'md:col-span-3 md:mt-8',
  'md:col-span-5 md:mt-0',
  'md:col-span-4 md:mt-10',
  'md:col-span-6 md:mt-4',
  'md:col-span-6 md:mt-10',
];

interface Chapter03HerWorldProps {
  id: string;
  chapterNumber: string;
  data: NonNullable<BirthdayProfile['gallery']>;
  monochrome?: boolean;
}

export function Chapter03HerWorld({
  id,
  chapterNumber,
  data,
  monochrome = false,
}: Chapter03HerWorldProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [captionIndex, setCaptionIndex] = useState(0);
  const [spotlightImgMissing, setSpotlightImgMissing] = useState(false);

  const lightboxItems = data.spotlight ? [...data.items, data.spotlight.item] : data.items;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight')
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % lightboxItems.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + lightboxItems.length) % lightboxItems.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, lightboxItems.length]);

  const activeItem = activeIndex !== null ? lightboxItems[activeIndex] : null;

  return (
    <section
      id={id}
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10"
      style={{
        background:
          'linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--theme-black-cherry) 65%, transparent) 50%, transparent 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[var(--theme-champagne)]">
          <span>Chapter {chapterNumber}</span>
          <span className="h-px w-12 bg-[var(--theme-wine-burgundy)]" />
          <span>{data.chapterTitle}</span>
        </div>

        <div className="mt-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl sm:text-6xl text-[var(--theme-ivory)] leading-[1.06]">
              {data.heading}
              <span className="italic text-[var(--theme-champagne)]">
                {' '}
                {data.highlightedHeading}
              </span>
            </h2>
            {data.intro && (
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-[var(--theme-ivory)]/80 leading-relaxed">
                {data.intro}
              </p>
            )}
          </div>
          {data.helperText && (
            <p className="text-xs tracking-[0.18em] uppercase text-[var(--theme-muted-rose)] shrink-0">
              {data.helperText}
            </p>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-6 items-start">
          {data.items.map((photo, index) => {
            const isPolaroid = photo.frameStyle === 'polaroid';
            return (
              <div key={photo.id} className={EDITORIAL_POSITIONS[index] || 'md:col-span-4'}>
                <TiltCard
                  maxTilt={6}
                  onClick={() => setActiveIndex(index)}
                  cursorMode="view"
                  cursorLabel="OPEN"
                  className={`group cursor-pointer transition-all duration-500 ${
                    isPolaroid
                      ? 'bg-[var(--theme-ivory)] p-3 pb-7 rounded-sm shadow-[0_24px_60px_rgba(0,0,0,0.85)]'
                      : 'rounded-xl border border-[var(--theme-wine-burgundy)]/45 bg-[var(--theme-black-cherry)]/85 p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] hover:border-[var(--theme-champagne)]/60'
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[var(--theme-near-black)]">
                    {photo.mediaType === 'video' ? (
                      <video
                        src={photo.src}
                        muted
                        playsInline
                        loop
                        autoPlay
                        className={`h-full w-full object-cover ${
                          monochrome ? 'grayscale contrast-[1.06]' : ''
                        }`}
                      />
                    ) : (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                          monochrome ? 'grayscale contrast-[1.06]' : ''
                        }`}
                      />
                    )}
                    {photo.hiddenNote && (
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#1A0A11]/95 via-[#1A0A11]/70 to-transparent opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
                        <p className="font-serif italic text-sm text-[#D2B58C]">
                          “{photo.hiddenNote}”
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <span
                      className={`font-serif italic text-sm ${
                        isPolaroid ? 'text-[#1A0A11]' : 'text-[#EAE0D8]/85'
                      }`}
                    >
                      {photo.caption || `Frame ${(index + 1).toString().padStart(2, '0')}`}
                    </span>
                    <span
                      className={`text-[10px] tracking-[0.2em] uppercase ${
                        isPolaroid ? 'text-[#641C35]' : 'text-[#D2B58C]/85'
                      }`}
                    >
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>

        {/* Optional Character / Spotlight Corner */}
        {data.spotlight && (
          <div className="mt-16">
            <TiltCard
              maxTilt={4}
              className="glass-panel rounded-3xl p-7 sm:p-10 border border-[#641C35]/55 bg-gradient-to-br from-[#30101D]/65 via-[#1A0A11]/85 to-[#090609]/95 shadow-[0_24px_70px_rgba(9,6,9,0.85)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 flex justify-center">
                  <TiltCard
                    maxTilt={5}
                    onClick={() => setActiveIndex(data.items.length)}
                    cursorMode="view"
                    cursorLabel="OPEN"
                    className="cursor-pointer w-full max-w-[260px] rounded-2xl border border-[#D2B58C]/45 bg-[#1A0A11]/90 p-2.5 shadow-[0_0_45px_rgba(100,28,53,0.45)]"
                  >
                    <div className="relative aspect-[3/4] w-full rounded-xl bg-[#090609] overflow-hidden flex items-center justify-center">
                      {!spotlightImgMissing ? (
                        <img
                          src={data.spotlight.item.src}
                          alt={data.spotlight.item.alt}
                          loading="lazy"
                          onError={() => setSpotlightImgMissing(true)}
                          className={`h-full w-full ${
                            data.spotlight.item.objectFit === 'contain'
                              ? 'object-contain'
                              : 'object-cover'
                          } transition-transform duration-700 hover:scale-105`}
                        />
                      ) : (
                        <span className="text-xs text-[#D2B58C]">
                          {data.spotlight.item.caption}
                        </span>
                      )}
                      {data.spotlight.item.badge && (
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-[#090609]/85 border border-[#D2B58C]/40 px-2.5 py-0.5 text-[9px] tracking-[0.18em] uppercase text-[#D2B58C]">
                          {data.spotlight.item.badge}
                        </span>
                      )}
                    </div>
                    {data.spotlight.item.caption && (
                      <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
                        <span className="font-serif italic text-sm text-[#EAE0D8]">
                          {data.spotlight.item.caption}
                        </span>
                      </div>
                    )}
                  </TiltCard>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  <div>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#D2B58C]">
                      {data.spotlight.eyebrow}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#EAE0D8] mt-1.5">
                      {data.spotlight.title}{' '}
                      <span className="italic text-[#D2B58C]">
                        {data.spotlight.highlightedTitle}
                      </span>
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {data.spotlight.traits.map((trait) => (
                      <span
                        key={trait}
                        className="rounded-full border border-[#641C35]/60 bg-[#1A0A11]/80 px-3.5 py-1.5 text-xs text-[#EAE0D8]/85"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>

                  {data.spotlight.captions.length > 0 && (
                    <div className="pt-4 border-t border-[#956071]/25">
                      <p className="font-serif italic text-xl sm:text-2xl text-[#D2B58C] leading-relaxed">
                        “{data.spotlight.captions[captionIndex]}”
                      </p>
                      {data.spotlight.captions.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setCaptionIndex(
                              (prev) => (prev + 1) % data.spotlight!.captions.length
                            )
                          }
                          className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D2B58C]/45 bg-[#4A1026]/75 px-4 py-2 text-[11px] tracking-[0.18em] uppercase text-[#EAE0D8] hover:bg-[#641C35] transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#D2B58C]" />
                          <span>Next Caption</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </TiltCard>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[80] bg-[#090609]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-[max(1.25rem,env(safe-area-inset-top))] right-5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-[#956071]/40 p-3 text-[#EAE0D8] hover:border-[#D2B58C] hover:bg-[#4A1026]/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + lightboxItems.length) % lightboxItems.length
                );
              }}
              aria-label="Previous item"
              className="absolute left-3 sm:left-6 rounded-full border border-[#956071]/40 bg-[#1A0A11]/85 p-3 text-[#EAE0D8] hover:border-[#D2B58C] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full flex flex-col items-center"
            >
              <div className="relative w-full max-h-[75vh] aspect-[3/4] overflow-hidden rounded-lg border border-[#641C35]/60 shadow-2xl bg-[#090609]">
                {activeItem.mediaType === 'video' ? (
                  <video
                    src={activeItem.src}
                    controls
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt}
                    className={`h-full w-full ${
                      activeItem.objectFit === 'contain' ? 'object-contain' : 'object-cover'
                    } ${monochrome ? 'grayscale contrast-[1.06]' : ''}`}
                  />
                )}
              </div>
              <div className="mt-4 flex items-center justify-between w-full text-sm">
                <div>
                  {activeItem.caption && (
                    <span className="font-serif italic text-lg text-[#EAE0D8]">
                      {activeItem.caption}
                    </span>
                  )}
                  {activeItem.hiddenNote && (
                    <span className="ml-3 font-serif italic text-sm text-[#D2B58C]">
                      · {activeItem.hiddenNote}
                    </span>
                  )}
                </div>
                <span className="text-xs tracking-[0.22em] uppercase text-[#956071]">
                  {activeIndex + 1} / {lightboxItems.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % lightboxItems.length);
              }}
              aria-label="Next item"
              className="absolute right-3 sm:right-6 rounded-full border border-[#956071]/40 bg-[#1A0A11]/85 p-3 text-[#EAE0D8] hover:border-[#D2B58C] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
