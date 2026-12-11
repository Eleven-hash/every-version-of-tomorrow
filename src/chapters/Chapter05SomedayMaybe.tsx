import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Compass, Film, Plus } from 'lucide-react';
import { CHAPTER_05_PHOTO, type PersonalNote } from '../data/experienceData';
import { WebGLCanvasWrapper } from '../components/WebGLCanvasWrapper';
import { ChapterAtmosphere3D } from '../scenes/ChapterAtmosphere3D';
import { TiltCard } from '../components/TiltCard';
import { WorldCupMap } from '../components/WorldCupMap';

gsap.registerPlugin(ScrollTrigger);

const NOTES_KEY = 'evot_personal_notes_v1';

const PLANS = [
  'Exploring Kochi 🌆✨',
  'Watching more movies 🎬🍿',
  'Playing badminton at a turf 🏸😂',
  'Exploring new places 🗺️📸',
  'More things to argue about 😂',
];

const DESTINATIONS = [
  {
    country: 'Spain',
    city: 'Seville & Madrid',
    image: '/assets/travel/spain.jpg',
    caption: 'Architecture, unfamiliar streets & stadium atmosphere',
  },
  {
    country: 'Portugal',
    city: 'Algarve & Lisbon Coast',
    image: '/assets/travel/portugal.jpg',
    caption: 'Coastal roads, Atlantic cliffs & late sunsets',
  },
  {
    country: 'Morocco',
    city: 'Chefchaouen & Markets',
    image: '/assets/travel/morocco.jpg',
    caption: 'Vibrant markets, local food & stories along the way',
  },
];

export function Chapter05SomedayMaybe({
  hasWebGL,
  isMobile,
  reducedMotion,
}: {
  hasWebGL: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [addedRoadTrip, setAddedRoadTrip] = useState(false);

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
    if (addedRoadTrip) return;
    setAddedRoadTrip(true);
    try {
      const saved = localStorage.getItem(NOTES_KEY);
      const existing: PersonalNote[] = saved ? (JSON.parse(saved) as PersonalNote[]) : [];
      const already = existing.some((n) => n.text.includes('2030 World Cup'));
      if (!already) {
        existing.push({
          id: `note-wc2030-${Date.now()}`,
          category: 'Things we still need to do',
          text: '2030 World Cup Road Trip — Spain, Portugal & Morocco. Someday, maybe.',
        });
        localStorage.setItem(NOTES_KEY, JSON.stringify(existing));
      }
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="chapter-05"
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
        {/* Header + Kochi + Photo 10 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="ch5-reveal flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[#D2B58C]">
              <span>Chapter 05</span>
              <span className="h-px w-12 bg-[#641C35]" />
              <span>Someday, Maybe</span>
            </div>

            <h2 className="ch5-reveal font-serif text-4xl sm:text-6xl text-[#EAE0D8] mt-5 leading-[1.06]">
              “Another random plan.
              <span className="italic text-[#D2B58C]"> Obviously.”</span>
            </h2>

            <p className="ch5-reveal mt-4 text-sm sm:text-base text-[#EAE0D8]/80 leading-relaxed">
              With you planning to study in Kochi—and me possibly working there too—these are just a few possibilities waiting to happen if we get the chance.
            </p>

            <div className="ch5-reveal mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PLANS.map((plan, idx) => (
                <div
                  key={plan}
                  className="rounded-xl border border-[#641C35]/45 bg-[#1A0A11]/75 px-4 py-3 flex items-center gap-3"
                >
                  <span className="text-xs tracking-[0.2em] text-[#D2B58C]">0{idx + 1}</span>
                  <span className="text-sm text-[#EAE0D8]/90">{plan}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ch5-reveal lg:col-span-5 flex justify-center">
            <TiltCard
              maxTilt={6}
              className="w-full max-w-[290px] rounded-2xl border border-[#641C35]/50 bg-[#1A0A11]/85 p-3 shadow-2xl"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#090609]">
                <img
                  src={CHAPTER_05_PHOTO.src}
                  alt={`Amala — ${CHAPTER_05_PHOTO.caption}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-center font-serif italic text-xs text-[#D2B58C]/85">
                “{CHAPTER_05_PHOTO.hiddenNote}”
              </p>
            </TiltCard>
          </div>
        </div>

        {/* Future Movie Plan: Mayan Chapter One & Chapter Two */}
        <div className="ch5-reveal glass-panel rounded-3xl p-7 sm:p-9 border border-[#641C35]/55">
          <div className="flex items-center gap-2.5 text-[11px] tracking-[0.24em] uppercase text-[#D2B58C]">
            <Film className="w-4 h-4" />
            <span>Future Movie Plan · 🎬🍿</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-4xl text-[#EAE0D8] mt-3 leading-snug">
            “Mayan: Chapter One is out. Chapter Two is something we should watch together.”
          </h3>
          <p className="mt-3 font-serif italic text-lg text-[#D2B58C]">
            “One more movie night to add to the list. This time, we’re watching it together.” 🍿✨
          </p>
        </div>

        {/* The World Cup Road Trip — 2030 */}
        <div className="ch5-reveal glass-panel rounded-3xl p-7 sm:p-10 border border-[#641C35]/60 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 text-[11px] tracking-[0.25em] uppercase text-[#D2B58C]">
                <Compass className="w-4 h-4" />
                <span>Someday Adventure · ⚽🌍✈️</span>
              </div>
              <h3 className="font-display text-3xl sm:text-5xl text-[#EAE0D8] mt-2">
                The World Cup Road Trip — <span className="text-[#D2B58C]">2030</span>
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
              <p className="font-serif text-2xl sm:text-3xl text-[#D2B58C] italic">
                “Hey, remember that night I told you about the 2030 World Cup trip?”
              </p>
              <p>
                Spain, Portugal and Morocco. The whole idea of travelling through three countries, enjoying the World Cup, exploring new places, experiencing different cultures and just having an adventure.
              </p>
              <p>
                At the time, I think I just said it in the flow of our conversation. But honestly, the more I think about it, the more I actually want to make that trip happen.
              </p>
              <p>
                I’d genuinely love to travel there with you. Watch some football, explore the cities, try new food, get lost in unfamiliar streets and collect a few stories along the way. 🗺️📸
              </p>
              <p className="text-[#EAE0D8]">
                Maybe it started as just another random idea that night. But now, it’s something I’d really love to experience.
              </p>
            </div>

            {/* Large Geographically Accurate Map */}
            <WorldCupMap />
          </div>

          {/* Authentic Destination Photography */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DESTINATIONS.map((dest) => (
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

          <p className="text-center font-serif italic text-xl sm:text-2xl text-[#D2B58C] pt-2">
            “Spain. Portugal. Morocco. World Cup 2030. Let’s make this one happen someday. ⚽🌍”
          </p>
        </div>
      </div>
    </section>
  );
}
