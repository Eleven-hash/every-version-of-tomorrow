import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCcw } from 'lucide-react';
import type { MediaItem } from '../profiles/types';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

interface NarrativeChapterProps {
  id: string;
  chapterNumber: string;
  chapterTitle: string;
  chapterSubtitle: string;
  heading: string;
  highlightedHeading?: string;
  paragraphs: string[];
  tags?: string[];
  closingNote?: string;
  locationNote?: string;
  photo?: MediaItem;
  photos?: MediaItem[];
  monochrome?: boolean;
}

export function ChapterNarrative({
  id,
  chapterNumber,
  chapterTitle,
  chapterSubtitle,
  heading,
  highlightedHeading,
  paragraphs,
  tags,
  closingNote,
  locationNote,
  photo,
  photos,
  monochrome = false,
}: NarrativeChapterProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.narr-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 78%',
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:pr-48 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--theme-black-cherry) 68%, transparent) 50%, transparent 100%)',
      }}
    >
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="narr-reveal flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[var(--theme-champagne)]">
          <span>Chapter {chapterNumber}</span>
          <span className="h-px w-12 bg-[var(--theme-wine-burgundy)]" />
          <span>{chapterSubtitle || chapterTitle}</span>
        </div>

        <h2 className="narr-reveal font-serif text-3xl sm:text-5xl md:text-6xl text-[var(--theme-ivory)] mt-5 leading-[1.08]">
          {heading}
          {highlightedHeading && (
            <span className="block italic text-[var(--theme-champagne)]">
              {highlightedHeading}
            </span>
          )}
        </h2>

        <div
          className={`narr-reveal mt-8 grid grid-cols-1 ${
            photo ? 'lg:grid-cols-12 gap-8 lg:gap-10 items-center' : ''
          }`}
        >
          <div
            className={`${
              photo ? 'lg:col-span-7' : ''
            } glass-panel rounded-3xl p-7 sm:p-10 space-y-4`}
          >
            {locationNote && (
              <p className="text-[10px] tracking-[0.22em] uppercase text-[var(--theme-muted-rose)] pb-2 border-b border-[var(--theme-muted-rose)]/20">
                {locationNote}
              </p>
            )}

            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-sm sm:text-base text-[var(--theme-ivory)]/88 leading-relaxed"
              >
                {p}
              </p>
            ))}

            {tags && tags.length > 0 && (
              <div className="pt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--theme-wine-burgundy)]/70 bg-[var(--theme-near-black)]/70 px-3.5 py-1.5 text-[11px] tracking-[0.12em] text-[var(--theme-ivory)]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {closingNote && (
              <p className="pt-4 border-t border-[var(--theme-muted-rose)]/20 font-serif italic text-xl sm:text-2xl text-[var(--theme-champagne)]">
                {closingNote}
              </p>
            )}
          </div>

          {photo && (
            <div className="lg:col-span-5 flex justify-center">
              <TiltCard
                maxTilt={5}
                className="w-full max-w-[320px] rounded-2xl border border-[var(--theme-wine-burgundy)]/55 bg-[var(--theme-black-cherry)]/90 p-2.5 shadow-2xl"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--theme-near-black)]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      monochrome ? 'grayscale contrast-[1.06]' : ''
                    }`}
                  />
                </div>
                {(photo.caption || photo.credit) && (
                  <div className="mt-2.5 px-1 space-y-0.5">
                    {photo.caption && (
                      <p className="font-serif italic text-xs text-[var(--theme-champagne)]">
                        {photo.caption}
                      </p>
                    )}
                    {photo.credit && (
                      <p className="text-[10px] text-[var(--theme-muted-rose)]">{photo.credit}</p>
                    )}
                  </div>
                )}
              </TiltCard>
            </div>
          )}
        </div>

        {photos && photos.length > 0 && (
          <div
            className={`narr-reveal mt-8 grid grid-cols-1 ${
              photos.length === 1
                ? 'max-w-xl'
                : photos.length === 2
                ? 'md:grid-cols-2'
                : 'sm:grid-cols-2 md:grid-cols-3'
            } gap-6`}
          >
            {photos.map((item) => (
              <TiltCard
                key={item.id}
                maxTilt={5}
                className="rounded-2xl border border-[var(--theme-wine-burgundy)]/55 bg-[var(--theme-black-cherry)] p-3 shadow-xl"
              >
                <div
                  className={`${
                    item.objectFit === 'contain' ? 'aspect-[3/4]' : 'aspect-[16/10]'
                  } w-full overflow-hidden rounded-xl bg-[var(--theme-near-black)] relative`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className={`h-full w-full ${
                      item.objectFit === 'contain' ? 'object-contain' : 'object-cover'
                    } ${monochrome ? 'grayscale contrast-[1.06]' : ''}`}
                  />
                  {item.badge && (
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-[var(--theme-near-black)]/85 border border-[var(--theme-champagne)]/35 px-2.5 py-0.5 text-[9px] tracking-[0.18em] uppercase text-[var(--theme-champagne)]">
                      {item.badge}
                    </span>
                  )}
                </div>
                {(item.caption || item.credit) && (
                  <div className="mt-2.5 px-1 space-y-1">
                    {item.caption && (
                      <p className="font-serif italic text-sm text-[var(--theme-champagne)]">
                        {item.caption}
                      </p>
                    )}
                    {item.credit && (
                      <p className="text-[10px] text-[var(--theme-muted-rose)] leading-snug">
                        {item.credit}
                      </p>
                    )}
                  </div>
                )}
              </TiltCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface ChapterClosingWishProps {
  id: string;
  chapterNumber: string;
  chapterTitle: string;
  chapterSubtitle: string;
  eyebrow: string;
  headline: string;
  finalLine: string;
  photo?: MediaItem;
  monochrome?: boolean;
  credits?: string[];
  replayLabel?: string;
  onReplay: () => void;
}

export function ChapterClosingWish({
  id,
  chapterNumber,
  chapterSubtitle,
  eyebrow,
  headline,
  finalLine,
  photo,
  monochrome = false,
  credits,
  replayLabel,
  onReplay,
}: ChapterClosingWishProps) {
  return (
    <section
      id={id}
      className="relative w-full pt-20 pb-28 sm:py-32 px-6 sm:px-10 lg:pr-48 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, var(--theme-near-black) 0%, var(--theme-dark-wine) 55%, var(--theme-near-black) 100%)',
      }}
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
        <div className="flex items-center justify-center gap-4 text-xs tracking-[0.28em] uppercase text-[var(--theme-champagne)]">
          <span>Chapter {chapterNumber}</span>
          <span className="h-px w-10 bg-[var(--theme-wine-burgundy)]" />
          <span>{chapterSubtitle}</span>
        </div>

        <p className="text-[11px] tracking-[0.26em] uppercase text-[var(--theme-muted-rose)]">
          {eyebrow}
        </p>

        <h2 className="font-display text-2xl sm:text-4xl text-[var(--theme-ivory)]/85 tracking-wide uppercase">
          {headline}
        </h2>

        {photo && (
          <div className="flex justify-center pt-2">
            <TiltCard
              maxTilt={5}
              className="w-full max-w-[230px] rounded-2xl border border-[var(--theme-champagne)]/35 bg-[var(--theme-black-cherry)]/90 p-2.5 shadow-2xl"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--theme-near-black)]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${
                    monochrome ? 'grayscale contrast-[1.06]' : ''
                  }`}
                />
              </div>
            </TiltCard>
          </div>
        )}

        <div className="h-px w-24 mx-auto burgundy-line" />

        <blockquote className="font-serif italic text-2xl sm:text-4xl md:text-[2.5rem] text-[var(--theme-ivory)] leading-[1.35]">
          “{finalLine}”
        </blockquote>

        <div className="pt-4">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-wine-burgundy)] bg-[var(--theme-black-cherry)] px-6 py-3 text-xs tracking-[0.2em] uppercase text-[var(--theme-ivory)] hover:border-[var(--theme-champagne)] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[var(--theme-champagne)]" />
            <span>{replayLabel || 'Return to Opening'}</span>
          </button>
        </div>

        {credits && credits.length > 0 && (
          <div className="pt-12 border-t border-[var(--theme-wine-burgundy)]/35 text-left max-w-xl mx-auto space-y-1.5">
            <p className="text-[10px] tracking-[0.24em] uppercase text-[var(--theme-champagne)] mb-2">
              Image Credits
            </p>
            {credits.map((c, idx) => (
              <p key={idx} className="text-[11px] text-[var(--theme-muted-rose)] leading-relaxed">
                {c}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
