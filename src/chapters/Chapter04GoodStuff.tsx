import { useState } from 'react';
import { Car, Disc3, Film, Gamepad2, Plus, RotateCcw, Wine } from 'lucide-react';
import type { BirthdayProfile, MovieItem, SongItem } from '../profiles/types';
import type { AudioState } from '../hooks/useAudioController';
import type { PlaylistPlayerState } from '../hooks/usePlaylistPlayer';
import { WebGLCanvasWrapper } from '../components/WebGLCanvasWrapper';
import { ChapterAtmosphere3D, type AtmosphereVariant } from '../scenes/ChapterAtmosphere3D';
import { TiltCard } from '../components/TiltCard';
import { SoundtrackExperience } from '../components/SoundtrackExperience';

type TabKey = 'soundtrack' | 'drinks' | 'mustang' | 'cinema' | 'gaming';

interface Chapter04GoodStuffProps {
  id: string;
  chapterNumber: string;
  profileId: string;
  data: NonNullable<BirthdayProfile['interests']>;
  hasAudio: boolean;
  hasWebGL: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  audio: AudioState & {
    togglePlay: () => void;
    toggleMute: () => void;
  };
  playlist: PlaylistPlayerState & {
    selectTrack: (song: SongItem) => Promise<void>;
    togglePlayPause: () => Promise<void>;
    seek: (time: number) => void;
  };
}

export function Chapter04GoodStuff({
  id,
  chapterNumber,
  profileId,
  data,
  hasAudio,
  hasWebGL,
  isMobile,
  reducedMotion,
  audio,
  playlist,
}: Chapter04GoodStuffProps) {
  const availableTabs: { key: TabKey; label: string; icon: typeof Car }[] = [];
  if (data.songs && data.songs.length > 0)
    availableTabs.push({ key: 'soundtrack', label: 'Soundtrack 🎧🎶', icon: Disc3 });
  if (data.drinks && data.drinks.length > 0)
    availableTabs.push({ key: 'drinks', label: 'Drinks 🥂🍑', icon: Wine });
  if (data.cars && data.cars.length > 0)
    availableTabs.push({ key: 'mustang', label: 'Mustang 🏎️🔥', icon: Car });
  if (data.movies && data.movies.length > 0)
    availableTabs.push({ key: 'cinema', label: 'Cinema 🎬🍿', icon: Film });
  if (data.games && data.games.length > 0)
    availableTabs.push({ key: 'gaming', label: 'Gaming 🎮🕹️', icon: Gamepad2 });

  const [activeTab, setActiveTab] = useState<TabKey>(availableTabs[0]?.key || 'soundtrack');
  const [carMode, setCarMode] = useState<'red' | 'black'>('red');
  const [missingDrinkImg, setMissingDrinkImg] = useState<Record<string, boolean>>({});

  const moviesKey = `evot_movies_${profileId}_v1`;
  const songsKey = `evot_songs_${profileId}_v1`;

  const [movies, setMovies] = useState<MovieItem[]>(() => {
    const initial = data.movies || [];
    try {
      const saved = localStorage.getItem(moviesKey);
      return saved ? (JSON.parse(saved) as MovieItem[]) : initial;
    } catch {
      return initial;
    }
  });
  const [showMovieForm, setShowMovieForm] = useState(false);
  const [mTitle, setMTitle] = useState('');
  const [mLang, setMLang] = useState('');
  const [mGenre, setMGenre] = useState('');
  const [mNote, setMNote] = useState('');

  const [songs, setSongs] = useState<SongItem[]>(() => {
    const initial = data.songs || [];
    try {
      const saved = localStorage.getItem(songsKey);
      return saved ? (JSON.parse(saved) as SongItem[]) : initial;
    } catch {
      return initial;
    }
  });
  const [showSongForm, setShowSongForm] = useState(false);
  const [sTitle, setSTitle] = useState('');
  const [sArtist, setSArtist] = useState('');
  const [sFilm, setSFilm] = useState('');
  const [sSpotify, setSSpotify] = useState('');
  const [sYoutube, setSYoutube] = useState('');

  if (availableTabs.length === 0) return null;

  const activeCar =
    data.cars?.find((c) => c.mode === carMode) || data.cars?.[0];

  const atmosphereVariant: AtmosphereVariant =
    activeTab === 'mustang'
      ? 'automotive'
      : activeTab === 'cinema'
      ? 'cinema'
      : activeTab === 'gaming'
      ? 'gaming'
      : 'drinks';

  const addMovie = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mTitle.trim()) return;
    const next: MovieItem[] = [
      ...movies,
      {
        id: `mov-${Date.now()}`,
        title: mTitle.trim(),
        language: mLang.trim() || 'Cinema',
        genre: mGenre.trim() || 'Pick',
        personalNote: mNote.trim() || 'Added to the list.',
        watchStatus: 'On the list',
      },
    ];
    setMovies(next);
    try {
      localStorage.setItem(moviesKey, JSON.stringify(next));
    } catch {
      // ignore
    }
    setMTitle('');
    setMLang('');
    setMGenre('');
    setMNote('');
    setShowMovieForm(false);
  };

  const addSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sTitle.trim()) return;
    const next: SongItem[] = [
      ...songs,
      {
        id: `song-${Date.now()}`,
        title: sTitle.trim(),
        artist: sArtist.trim() || 'Artist',
        albumOrFilm: sFilm.trim() || 'Track',
        spotifyUrl: sSpotify.trim(),
        youtubeUrl: sYoutube.trim(),
      },
    ];
    setSongs(next);
    try {
      localStorage.setItem(songsKey, JSON.stringify(next));
    } catch {
      // ignore
    }
    setSTitle('');
    setSArtist('');
    setSFilm('');
    setSSpotify('');
    setSYoutube('');
    setShowSongForm(false);
  };

  return (
    <section
      id={id}
      className="relative w-full py-20 sm:py-28 px-6 sm:px-10 bg-[#090609] overflow-hidden"
    >
      <WebGLCanvasWrapper
        hasWebGL={hasWebGL}
        fallback={<div className="absolute inset-0 bg-[#090609]" />}
        className="absolute inset-0 pointer-events-none opacity-80"
      >
        <ChapterAtmosphere3D
          variant={atmosphereVariant}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          accentOverride={activeTab === 'mustang' && carMode === 'red' ? '#8B1E3F' : undefined}
        />
      </WebGLCanvasWrapper>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[380px] rounded-full opacity-25 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #641C35 0%, #30101D 60%, transparent 80%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 text-xs tracking-[0.28em] uppercase text-[#D2B58C]">
          <span>Chapter {chapterNumber}</span>
          <span className="h-px w-12 bg-[#641C35]" />
          <span>{data.chapterTitle}</span>
        </div>

        <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#EAE0D8] leading-[1.06]">
              {data.heading}
              <span className="italic text-[#D2B58C]"> {data.highlightedHeading}</span>
            </h2>
            <p className="mt-2 text-sm text-[#956071]">{data.summary}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {availableTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[0.16em] uppercase transition-all ${
                    active
                      ? 'bg-[#641C35] text-[#EAE0D8] border border-[#D2B58C]/65 shadow-[0_0_24px_rgba(100,28,53,0.6)]'
                      : 'glass-panel text-[#EAE0D8]/75 border border-[#641C35]/35 hover:border-[#D2B58C]/45 hover:text-[#EAE0D8]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#D2B58C]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === 'mustang' && activeCar && (
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#D2B58C]">
                  Red. Black. Mustang.
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#EAE0D8] mt-1">
                  {activeCar.title}
                </h3>
              </div>
              <div className="inline-flex rounded-full border border-[#641C35]/60 bg-[#1A0A11] p-1">
                <button
                  type="button"
                  onClick={() => setCarMode('red')}
                  className={`rounded-full px-4 py-1.5 text-xs tracking-[0.18em] uppercase transition-all ${
                    carMode === 'red'
                      ? 'bg-[#641C35] text-[#EAE0D8]'
                      : 'text-[#956071] hover:text-[#EAE0D8]'
                  }`}
                >
                  Red Spec
                </button>
                <button
                  type="button"
                  onClick={() => setCarMode('black')}
                  className={`rounded-full px-4 py-1.5 text-xs tracking-[0.18em] uppercase transition-all ${
                    carMode === 'black'
                      ? 'bg-[#30101D] text-[#EAE0D8] border border-[#D2B58C]/40'
                      : 'text-[#956071] hover:text-[#EAE0D8]'
                  }`}
                >
                  Black Spec
                </button>
              </div>
            </div>

            <TiltCard
              maxTilt={4}
              className="rounded-3xl border border-[#641C35]/55 bg-gradient-to-b from-[#30101D]/60 to-[#090609]/95 p-3 sm:p-5 shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#090609]">
                <img
                  src={activeCar.imagePath}
                  alt={activeCar.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0A11]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
                  <span className="text-xs tracking-[0.2em] uppercase text-[#D2B58C]">
                    {activeCar.subtitle}
                  </span>
                  <span className="text-xs sm:text-sm text-[#EAE0D8]/90">{activeCar.notes}</span>
                </div>
              </div>
            </TiltCard>
          </div>
        )}

        {activeTab === 'cinema' && data.movies && (
          <div className="mt-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {data.cinemaDescription && (
                <p className="text-sm text-[#EAE0D8]/80 max-w-2xl">{data.cinemaDescription}</p>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowMovieForm((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D2B58C]/50 bg-[#4A1026]/70 px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#EAE0D8] hover:bg-[#641C35]"
                >
                  <Plus className="w-3.5 h-3.5 text-[#D2B58C]" />
                  <span>Add Recommendation</span>
                </button>
                {movies.length > data.movies.length && (
                  <button
                    type="button"
                    onClick={() => {
                      setMovies(data.movies || []);
                      localStorage.removeItem(moviesKey);
                    }}
                    className="rounded-full border border-[#956071]/30 p-2 text-[#956071] hover:text-[#EAE0D8]"
                    aria-label="Reset movies"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {showMovieForm && (
              <form
                onSubmit={addMovie}
                className="glass-panel rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                <input
                  type="text"
                  value={mTitle}
                  onChange={(e) => setMTitle(e.target.value)}
                  placeholder="Title"
                  className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
                />
                <input
                  type="text"
                  value={mLang}
                  onChange={(e) => setMLang(e.target.value)}
                  placeholder="Language"
                  className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
                />
                <input
                  type="text"
                  value={mGenre}
                  onChange={(e) => setMGenre(e.target.value)}
                  placeholder="Genre"
                  className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
                />
                <input
                  type="text"
                  value={mNote}
                  onChange={(e) => setMNote(e.target.value)}
                  placeholder="Short note..."
                  className="sm:col-span-2 rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#D2B58C] text-[#090609] px-5 py-2 text-xs font-medium tracking-[0.16em] uppercase"
                >
                  Save
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {movies.map((m) => (
                <TiltCard
                  key={m.id}
                  className="glass-panel rounded-2xl p-6 border border-[#641C35]/40 hover:border-[#D2B58C]/55 flex flex-col justify-between min-h-[180px]"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#D2B58C]">
                      <span>{m.language}</span>
                      <span>{m.watchStatus}</span>
                    </div>
                    <h4 className="font-serif text-2xl text-[#EAE0D8] mt-2">{m.title}</h4>
                    <p className="text-xs text-[#956071] mt-1">{m.genre}</p>
                  </div>
                  <p className="text-sm text-[#EAE0D8]/80 mt-4">{m.personalNote}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gaming' && data.games && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.games.map((game) => (
              <TiltCard
                key={game.id}
                className="glass-panel rounded-2xl p-6 border border-[#641C35]/40 hover:border-[#D2B58C]/55 flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#D2B58C]">
                    <span>{game.category}</span>
                    <Gamepad2 className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#EAE0D8] mt-3">
                    {game.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#EAE0D8]/75 leading-relaxed">
                    {game.atmosphere}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#956071]/20 text-xs italic text-[#D2B58C]">
                  {game.note}
                </p>
              </TiltCard>
            ))}
          </div>
        )}

        {activeTab === 'drinks' && data.drinks && (
          <div
            className={`mt-10 grid grid-cols-1 ${
              data.drinks.length === 2
                ? 'md:grid-cols-2 max-w-3xl mx-auto gap-8'
                : 'md:grid-cols-3 gap-6'
            }`}
          >
            {data.drinks.map((drink) => {
              const isMissing = !drink.imagePath || missingDrinkImg[drink.id];
              return (
                <TiltCard
                  key={drink.id}
                  className="glass-panel rounded-3xl p-6 border border-[#641C35]/45 hover:border-[#D2B58C]/60 flex flex-col justify-between transition-all duration-500"
                >
                  <div
                    className="relative aspect-[3/4] w-full rounded-2xl border border-[#641C35]/40 bg-gradient-to-b from-[#1A0A11] via-[#30101D]/45 to-[#090609] flex items-center justify-center overflow-hidden mb-5"
                    style={{
                      boxShadow: `inset 0 0 65px ${drink.accentHex}24`,
                    }}
                  >
                    {!isMissing && drink.imagePath ? (
                      <>
                        <img
                          src={drink.imagePath}
                          alt={drink.name}
                          onError={() =>
                            setMissingDrinkImg((prev) => ({ ...prev, [drink.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0A11]/75 via-transparent to-[#090609]/25" />
                      </>
                    ) : (
                      <div className="text-center px-5">
                        <div
                          className="mx-auto mb-4 h-14 w-14 rounded-full border border-[#D2B58C]/35 flex items-center justify-center"
                          style={{ backgroundColor: `${drink.accentHex}33` }}
                        >
                          <Wine className="w-6 h-6 text-[#D2B58C]" />
                        </div>
                        <p className="text-xs text-[#EAE0D8]/70 mt-2 leading-relaxed">
                          {drink.placeholderNote}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#D2B58C]">
                      {drink.edition}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#EAE0D8] mt-1">
                      {drink.name}
                    </h3>
                    <p className="text-xs text-[#956071] mt-1.5">{drink.palette}</p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        )}

        {activeTab === 'soundtrack' && data.songs && (
          <SoundtrackExperience
            songs={songs}
            audio={audio}
            hasBackgroundAudio={hasAudio}
            playlist={playlist}
            reducedMotion={reducedMotion}
            showSongForm={showSongForm}
            onToggleSongForm={() => setShowSongForm((v) => !v)}
            sTitle={sTitle}
            setSTitle={setSTitle}
            sArtist={sArtist}
            setSArtist={setSArtist}
            sFilm={sFilm}
            setSFilm={setSFilm}
            sSpotify={sSpotify}
            setSSpotify={setSSpotify}
            sYoutube={sYoutube}
            setSYoutube={setSYoutube}
            onAddSong={addSong}
          />
        )}
      </div>
    </section>
  );
}
