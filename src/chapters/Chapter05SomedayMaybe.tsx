import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Compass, Film, Plus } from 'lucide-react';
import type { BirthdayProfile, PersonalNote } from '../profiles/types';
import { WebGLCanvasWrapper } from '../components/WebGLCanvasWrapper';
import { ChapterAtmosphere3D } from '../scenes/ChapterAtmosphere3D';
import { TiltCard } from '../components/TiltCard';
import { WorldCupMap } from '../components/WorldCupMap';

gsap.registerPlugin(ScrollTrigger);

interface Chapter05SomedayMaybeProps {
  id: string;
  chapterNumber: string;
  profileId: string;
  data: NonNullable<BirthdayProfile['futurePlans']>;
  hasWebGL: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function Chapter05SomedayMaybe({
  id,
  chapterNumber,
  profileId,
  data,
  hasWebGL,
  isMobile,
  reducedMotion,
}: Chapter05SomedayMaybeProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [addedRoadTrip, setAddedRoadTrip] = useState(false);

  const notesKey = `evot_personal_notes_${profileId}_v1`;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.ch5-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleAddSomeday = () => {
    if (addedRoadTrip || !data.roadTrip) return;
    setAddedRoadTrip(true);
    try {
      const saved = localStorage.getItem(notesKey);
      const existing: PersonalNote[] = saved ? (JSON.parse(saved) as PersonalNote[]) : [];
      const summaryText = `${data.roadTrip.title} ${data.roadTrip.highlightedYear}`;
      const already = existing.some((n) => n.text.includes(data.roadTrip!.highlightedYear));
      if (!already) {
        existing.push({
          id: `note-trip-${Date.now()}`,
          category: 'Things we still need to do',
          text: `${summaryText} — Someday, maybe.`,
        });
        localStorage.setItem(notesKey, JSON.stringify(existing));
      }
    } catch {
      // ignore
    }
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 bg-gradient-to-b from-[#090609] via-[#1A0A11]/75 to-[#090609] overflow-hidden"
    >
      <WebGLCanvasWrapper
        hasWebGL={hasWebGL}
        fallback={<div className="absolute inset-0 bg-[#090609]" />}
        className="absolute inset-0 pointer-events-none opacity-80"
      >
        <ChapterAtmosphere3D
          variant="future"
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </WebGLCanvasWrapper>

      <div className="relative z-10 max-w-5xl mx-auto space-y-12">
        <div
          className={`grid grid-cols-1 ${
            data.photo ? 'lg:grid-cols-12 gap-8 items-center' : ''
          }`}
        >
          <div className={data.photo ? 'lg:col-span-7' : 'max-w-3xl'}>
            <div className="ch5-reveal flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[#D2B58C]">
              <span>Chapter {chapterNumber}</span>
              <span className="h-px w-12 bg-[#641C35]" />
              <span>{data.chapterTitle}</span>
            </div>

            <h2 className="ch5-reveal font-serif text-4xl sm:text-6xl text-[#EAE0D8] mt-5 leading-[1.06]">
              {data.heading}
              <span className="italic text-[#D2B58C]"> {data.highlightedHeading}</span>
            </h2>

            <p className="ch5-reveal mt-4 text-sm sm:text-base text-[#EAE0D8]/80 leading-relaxed">
              {data.intro}
            </p>

            {data.plans.length > 0 && (
              <div className="ch5-reveal mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.plans.map((plan, idx) => (
                  <div
                    key={plan}
                    className="rounded-xl border border-[#641C35]/45 bg-[#1A0A11]/75 px-4 py-3 flex items-center gap-3"
                  >
                    <span className="text-xs tracking-[0.2em] text-[#D2B58C]">0{idx + 1}</span>
                    <span className="text-sm text-[#EAE0D8]/90">{plan}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {data.photo && (
            <div className="ch5-reveal lg:col-span-5 flex justify-center">
              <TiltCard
                maxTilt={6}
                className="w-full max-w-[290px] rounded-2xl border border-[#641C35]/50 bg-[#1A0A11]/85 p-3 shadow-2xl"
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

        {data.moviePlan && (
          <div className="ch5-reveal glass-panel rounded-3xl p-7 sm:p-9 border border-[#641C35]/55">
            <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] uppercase text-[#D2B58C]">
              <Film className="w-4 h-4" />
              <span>{data.moviePlan.eyebrow}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#EAE0D8] mt-3 leading-snug">
              {data.moviePlan.headline}
            </h3>
            <p className="mt-3 font-serif italic text-lg text-[#D2B58C]">
              {data.moviePlan.caption}
            </p>
          </div>
        )}

        {data.roadTrip && (
          <div className="ch5-reveal glass-panel rounded-3xl p-7 sm:p-10 border border-[#641C35]/60 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 text-[11px] tracking-[0.25em] uppercase text-[#D2B58C]">
                  <Compass className="w-4 h-4" />
                  <span>{data.roadTrip.eyebrow}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-5xl text-[#EAE0D8] mt-2">
                  {data.roadTrip.title}{' '}
                  <span className="text-[#D2B58C]">{data.roadTrip.highlightedYear}</span>
                </h3>
              </div>

              <button
                type="button"
                onClick={handleAddSomeday}
                className={`self-start inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs tracking-[0.16em] uppercase transition-all ${
                  addedRoadTrip
                    ? 'bg-[#4A1026] border border-[#D2B58C] text-[#D2B58C]'
                    : 'bg-[#641C35] border border-[#D2B58C]/55 text-[#EAE0D8] hover:bg-[#4A1026]'
                }`}
              >
                {addedRoadTrip ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Added to Someday List ✓</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5 text-[#D2B58C]" />
                    <span>Add this to the someday list 🌍</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-8">
              <div className="space-y-3 text-sm sm:text-base text-[#EAE0D8]/85 leading-relaxed max-w-3xl">
                {data.roadTrip.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'font-serif text-2xl sm:text-3xl text-[#D2B58C] italic'
                        : idx === data.roadTrip!.paragraphs.length - 1
                        ? 'text-[#EAE0D8]'
                        : ''
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>

              {data.roadTrip.showWorldCupMap && <WorldCupMap />}
            </div>

            {data.roadTrip.destinations.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {data.roadTrip.destinations.map((dest) => (
                  <TiltCard
                    key={dest.country}
                    maxTilt={5}
                    className="rounded-2xl border border-[#641C35]/45 bg-[#1A0A11]/80 overflow-hidden"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#090609]">
                      <img
                        src={dest.image}
                        alt={`${dest.country} — ${dest.city}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#D2B58C]">
                        {dest.country} · {dest.city}
                      </span>
                      <p className="text-xs text-[#EAE0D8]/80 mt-1.5">{dest.caption}</p>
                    </div>
                  </TiltCard>
                ))}
              </div>
            )}

            <p className="text-center font-serif italic text-xl sm:text-2xl text-[#D2B58C] pt-2">
              {data.roadTrip.closingCaption}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
