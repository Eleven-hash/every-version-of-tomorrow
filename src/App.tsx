import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS } from './data/experienceData';
import { useMediaCapabilities } from './hooks/useMediaCapabilities';
import { useAudioController } from './hooks/useAudioController';
import { usePlaylistPlayer } from './hooks/usePlaylistPlayer';
import { CustomCursor } from './components/CustomCursor';
import { NavigationHUD } from './components/NavigationHUD';
import { AudioPlayerPill } from './components/AudioPlayerPill';
import { Chapter00Opening } from './chapters/Chapter00Opening';
import { Chapter01Beginning } from './chapters/Chapter01Beginning';
import { Chapter02LittleThings } from './chapters/Chapter02LittleThings';
import { Chapter03HerWorld } from './chapters/Chapter03HerWorld';
import { Chapter04GoodStuff } from './chapters/Chapter04GoodStuff';
import { Chapter05SomedayMaybe } from './chapters/Chapter05SomedayMaybe';
import { Chapter06MoreMemories } from './chapters/Chapter06MoreMemories';
import { Chapter07FinalLetter } from './chapters/Chapter07FinalLetter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { isMobile, prefersReducedMotion, hasWebGL } = useMediaCapabilities();
  const audio = useAudioController('/audio/background.mp3');
  const playlist = usePlaylistPlayer(() => {
    // Pause background soundtrack when a playlist song starts so they never overlap
    audio.pause();
  });

  // Pause playlist if user resumes background soundtrack from the floating pill
  const coordinatedAudio = {
    ...audio,
    togglePlay: () => {
      if (!audio.isPlaying) {
        playlist.pause();
      }
      audio.togglePlay();
    },
  };
  const [hasEntered, setHasEntered] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!hasEntered || prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [hasEntered, prefersReducedMotion]);

  useEffect(() => {
    if (!hasEntered) return;

    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = CHAPTERS.findIndex((c) => c.id === entry.target.id);
            if (idx !== -1) setActiveChapterIndex(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasEntered]);

  const scrollToChapter = useCallback(
    (index: number) => {
      const target = CHAPTERS[index];
      if (!target) return;
      const el = document.getElementById(target.id);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      setActiveChapterIndex(index);
    },
    [prefersReducedMotion]
  );

  const handleEnterExperience = useCallback(() => {
    setHasEntered(true);
    void audio.play();
    setTimeout(() => {
      const ch1 = document.getElementById('chapter-01');
      if (ch1) {
        ch1.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      setActiveChapterIndex(1);
    }, 80);
  }, [audio, prefersReducedMotion]);

  const handleReplay = useCallback(() => {
    scrollToChapter(0);
    setTimeout(() => {
      setHasEntered(false);
      setActiveChapterIndex(0);
    }, 850);
  }, [scrollToChapter]);

  return (
    <div className="relative min-h-screen bg-[#090609] text-[#EAE0D8]">
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor disabled={isMobile || prefersReducedMotion} />

      <NavigationHUD
        activeChapterIndex={activeChapterIndex}
        onSelectChapter={scrollToChapter}
        hasEntered={hasEntered}
      />

      <AudioPlayerPill audio={coordinatedAudio} hasEntered={hasEntered} />

      <main>
        <Chapter00Opening
          onEnter={handleEnterExperience}
          hasWebGL={hasWebGL}
          isMobile={isMobile}
          reducedMotion={prefersReducedMotion}
        />

        {hasEntered && (
          <>
            <Chapter01Beginning reducedMotion={prefersReducedMotion} />
            <Chapter02LittleThings />
            <Chapter03HerWorld />
            <Chapter04GoodStuff
              hasWebGL={hasWebGL}
              isMobile={isMobile}
              reducedMotion={prefersReducedMotion}
              audio={coordinatedAudio}
              playlist={playlist}
            />
            <Chapter05SomedayMaybe
              hasWebGL={hasWebGL}
              isMobile={isMobile}
              reducedMotion={prefersReducedMotion}
            />
            <Chapter06MoreMemories />
            <Chapter07FinalLetter
              hasWebGL={hasWebGL}
              reducedMotion={prefersReducedMotion}
              onReplay={handleReplay}
            />
          </>
        )}
      </main>
    </div>
  );
}
