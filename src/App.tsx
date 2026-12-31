import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getActiveProfile } from './profiles';
import type { ChapterMeta } from './profiles/types';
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
import { ChapterClosingWish, ChapterNarrative } from './chapters/ChapterNarrative';
import { WebGLCanvasWrapper } from './components/WebGLCanvasWrapper';
import { WalkthroughScene3D } from './scenes/WalkthroughScene3D';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const profile = useMemo(() => getActiveProfile(), []);
  const { isMobile, prefersReducedMotion, hasWebGL } = useMediaCapabilities();

  const backgroundAudioUrl = profile.audio?.backgroundTrackUrl || '';
  const hasBackgroundAudio = Boolean(backgroundAudioUrl);
  const autoplayOnEnter = profile.audio?.autoplayOnEnter ?? true;

  const audio = useAudioController(backgroundAudioUrl);
  const playlist = usePlaylistPlayer(() => {
    if (hasBackgroundAudio) audio.pause();
  });

  const coordinatedAudio = {
    ...audio,
    togglePlay: () => {
      if (!audio.isPlaying) {
        playlist.pause();
      }
      audio.togglePlay();
    },
  };

  useEffect(() => {
    const root = document.documentElement;
    const t = profile.theme;
    root.style.setProperty('--theme-near-black', t.nearBlack);
    root.style.setProperty('--theme-black-cherry', t.blackCherry);
    root.style.setProperty('--theme-dark-wine', t.darkWine);
    root.style.setProperty('--theme-deep-burgundy', t.deepBurgundy);
    root.style.setProperty('--theme-wine-burgundy', t.wineBurgundy);
    root.style.setProperty('--theme-muted-rose', t.mutedRose);
    root.style.setProperty('--theme-champagne', t.champagne);
    root.style.setProperty('--theme-ivory', t.ivory);
    document.title = `${profile.siteTitle} — For ${profile.recipient.name}`;
  }, [profile]);

  const visibleChapters: ChapterMeta[] = useMemo(() => {
    const list: Omit<ChapterMeta, 'number'>[] = [
      { id: 'chapter-00', key: 'opening', title: 'Opening', subtitle: 'Prologue' },
    ];
    if (profile.story) {
      list.push({
        id: 'chapter-story',
        key: 'story',
        title: profile.story.chapterTitle,
        subtitle: profile.story.chapterSubtitle,
      });
    }
    if (profile.littleThings) {
      list.push({
        id: 'chapter-little-things',
        key: 'littleThings',
        title: profile.littleThings.chapterTitle,
        subtitle: profile.littleThings.chapterSubtitle,
      });
    }
    if (profile.filmsAndSeries) {
      list.push({
        id: 'chapter-films',
        key: 'filmsAndSeries',
        title: profile.filmsAndSeries.chapterTitle,
        subtitle: profile.filmsAndSeries.chapterSubtitle,
      });
    }
    if (profile.bleach) {
      list.push({
        id: 'chapter-bleach',
        key: 'bleach',
        title: profile.bleach.chapterTitle,
        subtitle: profile.bleach.chapterSubtitle,
      });
    }
    if (profile.goaMemory) {
      list.push({
        id: 'chapter-goa',
        key: 'goaMemory',
        title: profile.goaMemory.chapterTitle,
        subtitle: profile.goaMemory.chapterSubtitle,
      });
    }
    if (profile.gallery && profile.gallery.items.length > 0) {
      list.push({
        id: 'chapter-gallery',
        key: 'gallery',
        title: profile.gallery.chapterTitle,
        subtitle: profile.gallery.chapterSubtitle,
      });
    }
    if (profile.interests) {
      list.push({
        id: 'chapter-interests',
        key: 'interests',
        title: profile.interests.chapterTitle,
        subtitle: profile.interests.chapterSubtitle,
      });
    }
    if (profile.futurePlans) {
      list.push({
        id: 'chapter-future',
        key: 'futurePlans',
        title: profile.futurePlans.chapterTitle,
        subtitle: profile.futurePlans.chapterSubtitle,
      });
    }
    if (profile.memoriesBoard) {
      list.push({
        id: 'chapter-memories',
        key: 'memoriesBoard',
        title: profile.memoriesBoard.chapterTitle,
        subtitle: profile.memoriesBoard.chapterSubtitle,
      });
    }
    if (profile.finalLetter) {
      list.push({
        id: 'chapter-final-letter',
        key: 'finalLetter',
        title: profile.finalLetter.chapterTitle,
        subtitle: profile.finalLetter.chapterSubtitle,
      });
    }
    if (profile.futureHopes) {
      list.push({
        id: 'chapter-future-hopes',
        key: 'futureHopes',
        title: profile.futureHopes.chapterTitle,
        subtitle: profile.futureHopes.chapterSubtitle,
      });
    }
    if (profile.closingWish) {
      list.push({
        id: 'chapter-closing',
        key: 'closingWish',
        title: profile.closingWish.chapterTitle,
        subtitle: profile.closingWish.chapterSubtitle,
      });
    }

    return list.map((ch, idx) => ({
      ...ch,
      number: idx.toString().padStart(2, '0'),
    }));
  }, [profile]);

  const [hasEntered, setHasEntered] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!hasEntered) return;
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [hasEntered]);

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

    const elements = visibleChapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = visibleChapters.findIndex((c) => c.id === entry.target.id);
            if (idx !== -1) setActiveChapterIndex(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasEntered, visibleChapters]);

  const scrollToChapter = useCallback(
    (index: number) => {
      const target = visibleChapters[index];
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
    [prefersReducedMotion, visibleChapters]
  );

  const handleEnterExperience = useCallback(() => {
    setHasEntered(true);
    if (hasBackgroundAudio && autoplayOnEnter) {
      void audio.play();
    }
    setTimeout(() => {
      const firstChapter = visibleChapters[1];
      if (firstChapter) {
        const el = document.getElementById(firstChapter.id);
        el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setActiveChapterIndex(1);
      }
    }, 80);
  }, [audio, autoplayOnEnter, hasBackgroundAudio, prefersReducedMotion, visibleChapters]);

  const handleReplay = useCallback(() => {
    scrollToChapter(0);
    setTimeout(() => {
      setHasEntered(false);
      setActiveChapterIndex(0);
    }, 850);
  }, [scrollToChapter]);

  const getNumber = (key: ChapterMeta['key']) =>
    visibleChapters.find((c) => c.key === key)?.number || '01';

  const footerLabel = profile.recipient.birthdayDate
    ? `For ${profile.recipient.name} · ${profile.recipient.birthdayDate}`
    : `For ${profile.recipient.name}`;

  const activeChapterKey = visibleChapters[activeChapterIndex]?.key || 'opening';

  return (
    <div className="relative min-h-screen bg-[var(--theme-near-black)] text-[var(--theme-ivory)]">
      {hasEntered && (
        <WebGLCanvasWrapper
          hasWebGL={hasWebGL}
          alwaysMount
          fallback={<div className="fixed inset-0 pointer-events-none" />}
          className="fixed inset-0 z-0 pointer-events-none opacity-75"
        >
          <WalkthroughScene3D
            activeChapterKey={activeChapterKey}
            scrollProgress={scrollProgress}
            theme={profile.theme}
            isMobile={isMobile}
            reducedMotion={prefersReducedMotion}
          />
        </WebGLCanvasWrapper>
      )}

      <div className="film-grain" aria-hidden="true" />
      <CustomCursor disabled={isMobile || prefersReducedMotion} />

      <NavigationHUD
        chapters={visibleChapters}
        brandTitle={profile.siteTitle}
        footerLabel={footerLabel}
        activeChapterIndex={activeChapterIndex}
        onSelectChapter={scrollToChapter}
        hasEntered={hasEntered}
      />

      {hasBackgroundAudio && (
        <AudioPlayerPill audio={coordinatedAudio} hasEntered={hasEntered} />
      )}

      <main className="relative z-10">
        <Chapter00Opening
          data={profile.opening}
          theme={profile.theme}
          monochrome={profile.monochromePhotos}
          onEnter={handleEnterExperience}
          hasWebGL={hasWebGL}
          isMobile={isMobile}
          reducedMotion={prefersReducedMotion}
        />

        {hasEntered && (
          <>
            {profile.story && (
              <Chapter01Beginning
                id="chapter-story"
                chapterNumber={getNumber('story')}
                data={profile.story}
                monochrome={profile.monochromePhotos}
                reducedMotion={prefersReducedMotion}
              />
            )}
            {profile.littleThings && (
              <Chapter02LittleThings
                id="chapter-little-things"
                chapterNumber={getNumber('littleThings')}
                data={profile.littleThings}
              />
            )}
            {profile.filmsAndSeries && (
              <ChapterNarrative
                id="chapter-films"
                chapterNumber={getNumber('filmsAndSeries')}
                chapterTitle={profile.filmsAndSeries.chapterTitle}
                chapterSubtitle={profile.filmsAndSeries.chapterSubtitle}
                heading={profile.filmsAndSeries.heading}
                highlightedHeading={profile.filmsAndSeries.highlightedHeading}
                paragraphs={profile.filmsAndSeries.paragraphs}
                tags={profile.filmsAndSeries.threads}
                photo={profile.filmsAndSeries.photo}
                monochrome={profile.monochromePhotos}
              />
            )}
            {profile.bleach && (
              <ChapterNarrative
                id="chapter-bleach"
                chapterNumber={getNumber('bleach')}
                chapterTitle={profile.bleach.chapterTitle}
                chapterSubtitle={profile.bleach.chapterSubtitle}
                heading={profile.bleach.heading}
                highlightedHeading={profile.bleach.highlightedHeading}
                paragraphs={profile.bleach.paragraphs}
                photos={profile.bleach.photos}
                monochrome={profile.monochromePhotos}
              />
            )}
            {profile.goaMemory && (
              <ChapterNarrative
                id="chapter-goa"
                chapterNumber={getNumber('goaMemory')}
                chapterTitle={profile.goaMemory.chapterTitle}
                chapterSubtitle={profile.goaMemory.chapterSubtitle}
                heading={profile.goaMemory.heading}
                highlightedHeading={profile.goaMemory.highlightedHeading}
                paragraphs={profile.goaMemory.paragraphs}
                tags={profile.goaMemory.highlights}
                locationNote={profile.goaMemory.locationNote}
                photos={profile.goaMemory.photos}
                monochrome={profile.monochromePhotos}
              />
            )}
            {profile.gallery && profile.gallery.items.length > 0 && (
              <Chapter03HerWorld
                id="chapter-gallery"
                chapterNumber={getNumber('gallery')}
                data={profile.gallery}
                monochrome={profile.monochromePhotos}
              />
            )}
            {profile.interests && (
              <Chapter04GoodStuff
                id="chapter-interests"
                chapterNumber={getNumber('interests')}
                profileId={profile.id}
                data={profile.interests}
                hasAudio={hasBackgroundAudio}
                hasWebGL={hasWebGL}
                isMobile={isMobile}
                reducedMotion={prefersReducedMotion}
                audio={coordinatedAudio}
                playlist={playlist}
              />
            )}
            {profile.futurePlans && (
              <Chapter05SomedayMaybe
                id="chapter-future"
                chapterNumber={getNumber('futurePlans')}
                profileId={profile.id}
                data={profile.futurePlans}
                hasWebGL={hasWebGL}
                isMobile={isMobile}
                reducedMotion={prefersReducedMotion}
              />
            )}
            {profile.memoriesBoard && (
              <Chapter06MoreMemories
                id="chapter-memories"
                chapterNumber={getNumber('memoriesBoard')}
                profileId={profile.id}
                data={profile.memoriesBoard}
              />
            )}
            {profile.finalLetter && (
              <Chapter07FinalLetter
                id="chapter-final-letter"
                chapterNumber={getNumber('finalLetter')}
                data={profile.finalLetter}
                theme={profile.theme}
                hasWebGL={hasWebGL}
                isMobile={isMobile}
                reducedMotion={prefersReducedMotion}
                onReplay={handleReplay}
              />
            )}
            {profile.futureHopes && (
              <ChapterNarrative
                id="chapter-future-hopes"
                chapterNumber={getNumber('futureHopes')}
                chapterTitle={profile.futureHopes.chapterTitle}
                chapterSubtitle={profile.futureHopes.chapterSubtitle}
                heading={profile.futureHopes.heading}
                highlightedHeading={profile.futureHopes.highlightedHeading}
                paragraphs={
                  profile.futureHopes.paragraphs || [profile.futureHopes.intro]
                }
                tags={profile.futureHopes.ideas}
                closingNote={profile.futureHopes.closing}
                photos={profile.futureHopes.photos}
                monochrome={profile.monochromePhotos}
              />
            )}
            {profile.closingWish && (
              <ChapterClosingWish
                id="chapter-closing"
                chapterNumber={getNumber('closingWish')}
                chapterTitle={profile.closingWish.chapterTitle}
                chapterSubtitle={profile.closingWish.chapterSubtitle}
                eyebrow={profile.closingWish.eyebrow}
                headline={profile.closingWish.headline}
                finalLine={profile.closingWish.finalLine}
                photo={profile.closingWish.photo}
                monochrome={profile.monochromePhotos}
                credits={profile.closingWish.credits}
                replayLabel={profile.closingWish.replayLabel}
                onReplay={handleReplay}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
