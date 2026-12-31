import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { BirthdayProfile } from '../profiles/types';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

interface Chapter01BeginningProps {
  id: string;
  chapterNumber: string;
  data: NonNullable<BirthdayProfile['story']>;
  monochrome?: boolean;
  reducedMotion: boolean;
}

export function Chapter01Beginning({
  id,
  chapterNumber,
  data,
  monochrome = false,
  reducedMotion,
}: Chapter01BeginningProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ch1-seq', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.22,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 lg:pr-48 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--theme-black-cherry) 68%, transparent) 50%, transparent 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, var(--theme-wine-burgundy) 0%, var(--theme-dark-wine) 60%, transparent 80%)',
        }}
      />

      <div
        className={`relative z-10 max-w-5xl mx-auto grid grid-cols-1 ${
          data.photo ? 'lg:grid-cols-12 gap-10 lg:gap-12 items-center' : ''
        }`}
      >
        <div className={data.photo ? 'lg:col-span-7' : 'max-w-3xl'}>
          <div className="ch1-seq flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[var(--theme-champagne)]">
            <span>Chapter {chapterNumber}</span>
            <span className="h-px w-12 bg-[var(--theme-wine-burgundy)]" />
            <span>{data.chapterSubtitle}</span>
          </div>

          <h2 className="ch1-seq font-serif text-4xl sm:text-5xl text-[var(--theme-ivory)] mt-5 leading-[1.08]">
            {data.heading}
            <span className="block italic text-[var(--theme-champagne)]">
              {data.highlightedHeading}
            </span>
          </h2>

          <div className="mt-8 space-y-4">
            {data.lines.map((line, i) => (
              <p
                key={i}
                className={`ch1-seq leading-relaxed ${
                  i === data.lines.length - 1
                    ? 'font-serif italic text-2xl text-[var(--theme-champagne)] pt-2'
                    : 'text-sm sm:text-base text-[var(--theme-ivory)]/85'
                }`}
              >
                {line}
              </p>
            ))}
          </div>

          {data.tags && data.tags.length > 0 && (
            <div className="ch1-seq mt-8 flex flex-wrap gap-2">
              {data.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--theme-wine-burgundy)]/65 bg-[var(--theme-black-cherry)]/80 px-3.5 py-1 text-[11px] tracking-[0.12em] text-[var(--theme-ivory)]/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {data.photo && (
          <div className="ch1-seq lg:col-span-5 flex justify-center">
            <TiltCard
              maxTilt={6}
              className="w-full max-w-[330px] rounded-2xl border border-[var(--theme-wine-burgundy)]/55 bg-[var(--theme-black-cherry)]/90 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[var(--theme-near-black)]">
                <img
                  src={data.photo.src}
                  alt={data.photo.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${
                    monochrome ? 'grayscale contrast-[1.06]' : ''
                  }`}
                />
              </div>
              {data.photo.hiddenNote && (
                <p className="mt-2.5 text-center font-serif italic text-xs text-[var(--theme-champagne)]/85">
                  “{data.photo.hiddenNote}”
                </p>
              )}
            </TiltCard>
          </div>
        )}
      </div>
    </section>
  );
}
