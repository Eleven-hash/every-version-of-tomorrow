import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTER_01_PHOTO } from '../data/experienceData';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

const STORY_LINES = [
  "We weren't exactly strangers.",
  "We already knew each other existed. We'd crossed paths, seen each other around, and probably never thought much about it.",
  "But I don't think either of us expected that one day we'd end up talking this much.",
  'Funny how someone you already knew about can turn into someone you never run out of things to talk to.',
  'And well... that escalated quickly.',
];

export function Chapter01Beginning({ reducedMotion }: { reducedMotion: boolean }) {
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
      id="chapter-01"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 bg-gradient-to-b from-[#090609] via-[#1A0A11]/80 to-[#090609] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #641C35 0%, #30101D 60%, transparent 80%)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Story Sequence */}
        <div className="lg:col-span-7">
          <div className="ch1-seq flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[#D2B58C]">
            <span>Chapter 01</span>
            <span className="h-px w-12 bg-[#641C35]" />
            <span>Somehow, We Kept Crossing Paths</span>
          </div>

          <h2 className="ch1-seq font-serif text-4xl sm:text-5xl text-[#EAE0D8] mt-5 leading-[1.08]">
            We already knew of each other.
            <span className="block italic text-[#D2B58C]">
              We just didn’t know we’d get along this well. 💬✨
            </span>
          </h2>

          <div className="mt-8 space-y-4">
            {STORY_LINES.map((line, i) => (
              <p
                key={i}
                className={`ch1-seq leading-relaxed ${
                  i === STORY_LINES.length - 1
                    ? 'font-serif italic text-2xl text-[#D2B58C] pt-2'
                    : 'text-sm sm:text-base text-[#EAE0D8]/85'
                }`}
              >
                {line}
              </p>
            ))}
          </div>

          <div className="ch1-seq mt-8 flex flex-wrap gap-2">
            {[
              'Birthday Party Planning',
              'Themes & DJ Ideas',
              'Christmas Programmes',
              'Carol Rounds',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#641C35]/55 bg-[#1A0A11]/70 px-3.5 py-1 text-[11px] tracking-[0.12em] text-[#EAE0D8]/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Dedicated Chapter 01 Photograph */}
        <div className="ch1-seq lg:col-span-5 flex justify-center">
          <TiltCard
            maxTilt={6}
            className="w-full max-w-[330px] rounded-2xl border border-[#641C35]/55 bg-[#1A0A11]/85 p-3 shadow-[0_24px_70px_rgba(9,6,9,0.85)]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#090609]">
              <img
                src={CHAPTER_01_PHOTO.src}
                alt={`Amala — ${CHAPTER_01_PHOTO.caption}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-center font-serif italic text-xs text-[#D2B58C]/85">
              “{CHAPTER_01_PHOTO.hiddenNote}”
            </p>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
