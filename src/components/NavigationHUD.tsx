import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, X } from 'lucide-react';
import type { ChapterMeta } from '../profiles/types';

interface NavigationHUDProps {
  chapters: ChapterMeta[];
  brandTitle: string;
  footerLabel: string;
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
  hasEntered: boolean;
}

export function NavigationHUD({
  chapters,
  brandTitle,
  footerLabel,
  activeChapterIndex,
  onSelectChapter,
  hasEntered,
}: NavigationHUDProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!hasEntered || chapters.length === 0) return null;

  const current = chapters[activeChapterIndex] || chapters[1] || chapters[0];
  const progress =
    chapters.length > 1 ? (activeChapterIndex / (chapters.length - 1)) * 100 : 100;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-[max(1rem,env(safe-area-inset-top))] pb-3 flex items-center justify-between gap-2 pointer-events-none">
        <button
          type="button"
          onClick={() => onSelectChapter(0)}
          className="pointer-events-auto group flex items-center gap-2.5 text-left min-w-0 min-h-[40px]"
          aria-label="Return to prologue"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--theme-wine-burgundy)] ring-2 ring-[var(--theme-champagne)]/60 transition-transform group-hover:scale-125 shrink-0" />
          <span className="font-serif text-[11px] sm:text-sm tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[var(--theme-ivory)]/90 truncate max-w-[145px] sm:max-w-none">
            {brandTitle}
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2 sm:gap-5 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[var(--theme-ivory)]/85 glass-panel rounded-full px-2.5 py-1.5 sm:bg-transparent sm:border-0 sm:backdrop-blur-none sm:p-0">
            <span className="text-[var(--theme-champagne)] font-medium">{current.number}</span>
            <span className="hidden min-[400px]:inline text-[var(--theme-muted-rose)]">/</span>
            <span className="hidden min-[400px]:inline max-w-[82px] sm:max-w-none truncate">
              {current.title}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open chapter index"
            className="glass-panel flex items-center justify-center gap-2 rounded-full min-h-[40px] px-3.5 py-2 text-[11px] tracking-[0.18em] uppercase text-[var(--theme-ivory)] hover:border-[var(--theme-champagne)]/60 transition-all"
          >
            <Compass className="w-4 h-4 text-[var(--theme-champagne)]" />
            <span className="hidden sm:inline">Chapters</span>
          </button>
        </div>
      </header>

      {/* Top progress hairline */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[var(--theme-black-cherry)] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[var(--theme-deep-burgundy)] via-[var(--theme-wine-burgundy)] to-[var(--theme-champagne)] transition-all duration-500 ease-out"
          style={{ width: `${Math.max(6, progress)}%` }}
        />
      </div>

      {/* Tablet compact dot-rail sidebar (768px - 1023px) */}
      <nav
        aria-label="Chapter progress tablet"
        className="fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden md:flex lg:hidden flex-col items-center gap-2.5 glass-panel rounded-full px-2 py-3 border border-[var(--theme-wine-burgundy)]/45"
      >
        {chapters.slice(1).map((ch, idx) => {
          const actualIdx = idx + 1;
          const active = actualIdx === activeChapterIndex;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(actualIdx)}
              title={`${ch.number} · ${ch.title}`}
              aria-label={`Jump to ${ch.number} ${ch.title}`}
              className="p-1"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'w-2.5 h-2.5 bg-[var(--theme-champagne)] ring-2 ring-[var(--theme-wine-burgundy)]'
                    : 'w-1.5 h-1.5 bg-[var(--theme-muted-rose)]/50 hover:bg-[var(--theme-champagne)]'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Desktop Scrolling Sidebar (1024px+) */}
      <nav
        aria-label="Chapter progress"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3 glass-panel rounded-2xl px-3.5 py-4 border border-[var(--theme-wine-burgundy)]/45 shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
      >
        <div className="w-full flex items-center justify-end gap-2 pb-1.5 border-b border-[var(--theme-muted-rose)]/20">
          <span className="text-[9px] tracking-[0.24em] uppercase text-[var(--theme-muted-rose)]">
            {Math.round(progress)}%
          </span>
        </div>

        {chapters.slice(1).map((ch, idx) => {
          const actualIdx = idx + 1;
          const active = actualIdx === activeChapterIndex;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(actualIdx)}
              className="group flex items-center gap-2.5 py-0.5"
              aria-label={`Jump to ${ch.number} ${ch.title}`}
            >
              <span
                className={`text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                  active
                    ? 'opacity-100 text-[var(--theme-champagne)] font-medium translate-x-0'
                    : 'opacity-55 text-[var(--theme-ivory)]/65 group-hover:opacity-100 group-hover:text-[var(--theme-ivory)]'
                }`}
              >
                {ch.number} · {ch.title}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'w-6 h-[3px] bg-[var(--theme-wine-burgundy)] ring-1 ring-[var(--theme-champagne)]/70'
                    : 'w-2 h-[2px] bg-[var(--theme-muted-rose)]/40 group-hover:w-4 group-hover:bg-[var(--theme-champagne)]/80'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Full chapter index drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] bg-[#090609]/95 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-12 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#641C35]/40 pb-5">
              <div>
                <p className="text-[11px] tracking-[0.25em] uppercase text-[#D2B58C]">
                  Index of Chapters
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#EAE0D8] mt-1">
                  {brandTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close chapter index"
                className="rounded-full border border-[#956071]/35 p-2.5 text-[#EAE0D8] hover:border-[#D2B58C] hover:bg-[#4A1026]/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-8 max-w-6xl w-full mx-auto">
              {chapters.map((ch, idx) => {
                const isActive = idx === activeChapterIndex;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(idx);
                      setDrawerOpen(false);
                    }}
                    className={`group text-left p-5 rounded-xl border transition-all duration-300 ${
                      isActive
                        ? 'border-[#D2B58C]/70 bg-gradient-to-br from-[#4A1026]/80 to-[#1A0A11]/90 shadow-[0_0_30px_rgba(100,28,53,0.4)]'
                        : 'border-[#956071]/20 bg-[#1A0A11]/65 hover:border-[#641C35] hover:bg-[#30101D]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs tracking-[0.2em] uppercase text-[#D2B58C]">
                      <span>Chapter {ch.number}</span>
                      {isActive && <span className="text-[10px]">Active</span>}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#EAE0D8] mt-2 group-hover:text-[#D2B58C] transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-xs text-[#956071] mt-1">{ch.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="text-center text-xs tracking-[0.2em] uppercase text-[#956071]">
              {footerLabel}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
