import { useState } from 'react';
import { Plus, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import type { BirthdayProfile, NoteCategory, PersonalNote } from '../profiles/types';
import { TiltCard } from '../components/TiltCard';

const CATEGORIES: NoteCategory[] = [
  'Inside jokes',
  'Random memories',
  'Movie recommendations',
  'Things we still need to do',
  'Little messages',
];

interface Chapter06MoreMemoriesProps {
  id: string;
  chapterNumber: string;
  profileId: string;
  data: NonNullable<BirthdayProfile['memoriesBoard']>;
}

export function Chapter06MoreMemories({
  id,
  chapterNumber,
  profileId,
  data,
}: Chapter06MoreMemoriesProps) {
  const notesKey = `evot_personal_notes_${profileId}_v1`;

  const [notes, setNotes] = useState<PersonalNote[]>(() => {
    try {
      const saved = localStorage.getItem(notesKey);
      return saved ? (JSON.parse(saved) as PersonalNote[]) : data.initialNotes;
    } catch {
      return data.initialNotes;
    }
  });

  const [category, setCategory] = useState<NoteCategory>('Inside jokes');
  const [text, setText] = useState('');
  const [factIdx, setFactIdx] = useState<number | null>(null);
  const [jokeOpen, setJokeOpen] = useState(false);

  const saveNotes = (next: PersonalNote[]) => {
    setNotes(next);
    try {
      localStorage.setItem(notesKey, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    saveNotes([
      ...notes,
      { id: `note-${Date.now()}`, category, text: text.trim() },
    ]);
    setText('');
  };

  const handleDelete = (noteId: string) => {
    saveNotes(notes.filter((n) => n.id !== noteId));
  };

  const facts = data.easterEggFacts || [];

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

        <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#EAE0D8] leading-[1.06]">
              {data.heading}
              <span className="italic text-[#D2B58C]"> {data.highlightedHeading}</span>
            </h2>
            <p className="mt-2 text-sm text-[#956071]">{data.description}</p>
          </div>

          {facts.length > 0 && (
            <button
              type="button"
              onClick={() =>
                setFactIdx((prev) => (prev === null ? 0 : (prev + 1) % facts.length))
              }
              className="self-start inline-flex items-center gap-2 rounded-full border border-[#D2B58C]/45 bg-[#30101D]/80 px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#EAE0D8] hover:bg-[#641C35] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D2B58C]" />
              <span>Little Easter Egg</span>
            </button>
          )}
        </div>

        {factIdx !== null && facts[factIdx] && (
          <div className="mt-5 rounded-2xl border border-[#D2B58C]/40 bg-[#4A1026]/45 px-5 py-3.5 text-sm italic text-[#EAE0D8]">
            {facts[factIdx]}
          </div>
        )}

        {data.featuredJoke && (
          <div
            onClick={() => setJokeOpen((v) => !v)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setJokeOpen((v) => !v);
              }
            }}
            className="mt-8 cursor-pointer glass-panel rounded-2xl p-6 border border-[#641C35]/55 hover:border-[#D2B58C]/65 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] tracking-[0.24em] uppercase text-[#D2B58C]">
                {data.featuredJoke.label}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#EAE0D8] mt-1">
                {data.featuredJoke.prompt}
              </h3>
            </div>
            <div className="text-sm sm:text-base italic text-[#D2B58C]">
              {jokeOpen ? data.featuredJoke.reveal : 'Tap to reveal... 🤫'}
            </div>
          </div>
        )}

        <div
          className={`mt-8 grid grid-cols-1 ${
            data.photo ? 'lg:grid-cols-12 gap-8 items-start' : ''
          }`}
        >
          {data.photo && (
            <div className="lg:col-span-4 flex justify-center">
              <TiltCard
                maxTilt={6}
                className="w-full max-w-[270px] bg-[#EAE0D8] p-3 pb-7 rounded-sm shadow-2xl rotate-[-1.5deg] hover:rotate-0 transition-transform duration-500"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#090609]">
                  <img
                    src={data.photo.src}
                    alt={data.photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                {data.photo.hiddenNote && (
                  <p className="mt-3 text-center font-serif italic text-sm text-[#1A0A11]">
                    “{data.photo.hiddenNote}”
                  </p>
                )}
              </TiltCard>
            </div>
          )}

          <div className={data.photo ? 'lg:col-span-8' : ''}>
            <form
              onSubmit={handleAdd}
              className="glass-panel rounded-2xl p-5 border border-[#641C35]/45 flex flex-col sm:flex-row gap-3"
            >
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as NoteCategory)}
                aria-label="Note category"
                className="min-h-[44px] rounded-xl bg-[#090609]/85 border border-[#641C35]/55 px-3.5 py-2.5 text-base sm:text-xs tracking-[0.06em] text-[#EAE0D8] focus:outline-none focus:border-[#D2B58C]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write an inside joke, memory, or plan..."
                className="min-h-[44px] flex-1 rounded-xl bg-[#090609]/85 border border-[#641C35]/55 px-4 py-2.5 text-base sm:text-sm text-[#EAE0D8] placeholder:text-[#956071]/70 focus:outline-none focus:border-[#D2B58C]"
              />

              <button
                type="submit"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#641C35] border border-[#D2B58C]/50 px-5 py-2.5 text-xs tracking-[0.18em] uppercase text-[#EAE0D8] hover:bg-[#4A1026] transition-colors"
              >
                <Plus className="w-3.5 h-3.5 text-[#D2B58C]" />
                <span>Add</span>
              </button>
            </form>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {notes.map((note) => (
                <TiltCard
                  key={note.id}
                  className="glass-panel rounded-2xl p-5 border border-[#641C35]/35 flex flex-col justify-between min-h-[120px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#D2B58C]">
                      {note.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(note.id)}
                      aria-label="Delete note"
                      className="text-[#956071] hover:text-[#EAE0D8] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-[#EAE0D8]/90 leading-relaxed">
                    {note.text}
                  </p>
                </TiltCard>
              ))}
            </div>

            {notes.length !== data.initialNotes.length && (
              <button
                type="button"
                onClick={() => {
                  setNotes(data.initialNotes);
                  localStorage.removeItem(notesKey);
                }}
                className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#956071] hover:text-[#EAE0D8]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Notes</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
