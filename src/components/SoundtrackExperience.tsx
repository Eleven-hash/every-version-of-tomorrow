import { AnimatePresence, motion } from 'framer-motion';
import {
  Disc3,
  ExternalLink,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { SongItem } from '../profiles/types';
import type { AudioState } from '../hooks/useAudioController';
import type { PlaylistPlayerState } from '../hooks/usePlaylistPlayer';

interface SoundtrackExperienceProps {
  songs: SongItem[];
  audio: AudioState & {
    togglePlay: () => void;
    toggleMute: () => void;
  };
  hasBackgroundAudio?: boolean;
  playlist: PlaylistPlayerState & {
    selectTrack: (song: SongItem) => Promise<void>;
    togglePlayPause: () => Promise<void>;
    seek: (time: number) => void;
  };
  reducedMotion: boolean;
  showSongForm: boolean;
  onToggleSongForm: () => void;
  sTitle: string;
  setSTitle: (v: string) => void;
  sArtist: string;
  setSArtist: (v: string) => void;
  sFilm: string;
  setSFilm: (v: string) => void;
  sSpotify: string;
  setSSpotify: (v: string) => void;
  sYoutube: string;
  setSYoutube: (v: string) => void;
  onAddSong: (e: React.FormEvent) => void;
}

function formatSec(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const WAVE_BARS = [
  0.35, 0.72, 0.5, 0.92, 0.64, 0.85, 0.42, 0.96, 0.58, 0.78, 0.46, 0.88, 0.62, 0.94, 0.48, 0.74,
  0.54, 0.82,
];

export function SoundtrackExperience({
  songs,
  audio,
  hasBackgroundAudio = true,
  playlist,
  reducedMotion,
  showSongForm,
  onToggleSongForm,
  sTitle,
  setSTitle,
  sArtist,
  setSArtist,
  sFilm,
  setSFilm,
  sSpotify,
  setSSpotify,
  sYoutube,
  setSYoutube,
  onAddSong,
}: SoundtrackExperienceProps) {
  const displaySong = playlist.activeSong || songs[0];
  const currentIdx = songs.findIndex((s) => s.id === displaySong?.id);
  const isPlayingCurrent = Boolean(playlist.activeSong && playlist.isPlaying);

  const handlePrev = () => {
    if (songs.length === 0) return;
    const prevIdx = currentIdx <= 0 ? songs.length - 1 : currentIdx - 1;
    void playlist.selectTrack(songs[prevIdx]);
  };

  const handleNext = () => {
    if (songs.length === 0) return;
    const nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % songs.length;
    void playlist.selectTrack(songs[nextIdx]);
  };

  const handleMainPlayPause = () => {
    if (!playlist.activeSong && songs[0]) {
      void playlist.selectTrack(songs[0]);
    } else {
      void playlist.togglePlayPause();
    }
  };

  const progressPct =
    playlist.duration > 0 ? Math.min(100, (playlist.currentTime / playlist.duration) * 100) : 0;

  return (
    <div className="mt-10 space-y-8">
      {/* Independent Background Music Pill (hidden when no background track is supplied) */}
      {hasBackgroundAudio && (
        <div className="glass-panel rounded-2xl px-5 py-3.5 border border-[#641C35]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`h-9 w-9 rounded-full border border-[#D2B58C]/45 bg-[#4A1026] flex items-center justify-center shrink-0 ${
              audio.isPlaying && !reducedMotion ? 'vinyl-spin' : ''
            }`}
          >
            <Disc3 className="w-4 h-4 text-[#D2B58C]" />
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#D2B58C]">
              Site Background Music
            </p>
            <p className="text-xs text-[#EAE0D8]/80">
              {audio.isPlaying
                ? 'Playing across chapters (pauses automatically when you play a track below)'
                : 'Paused — independent from the vinyl player'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={audio.togglePlay}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#641C35] border border-[#D2B58C]/45 px-3.5 py-1.5 text-[11px] tracking-[0.15em] uppercase text-[#EAE0D8] hover:bg-[#4A1026] transition-colors"
          >
            {audio.isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{audio.isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={audio.toggleMute}
            aria-label="Toggle background music mute"
            className="rounded-full border border-[#641C35]/60 p-1.5 text-[#EAE0D8]"
          >
            {audio.isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
      )}

      {/* Main Burgundy Vinyl Turntable Stage */}
      <div className="relative rounded-3xl border border-[#641C35]/60 bg-gradient-to-br from-[#30101D]/70 via-[#1A0A11]/95 to-[#090609] p-6 sm:p-10 shadow-[0_28px_90px_rgba(9,6,9,0.95)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-30 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #641C35 0%, transparent 72%)' }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Large Animated Vinyl Record */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center">
              {/* Outer champagne halo when playing */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 rounded-full transition-opacity duration-700 blur-2xl ${
                  isPlayingCurrent ? 'opacity-45' : 'opacity-15'
                }`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(210,181,140,0.45) 0%, rgba(100,28,53,0.6) 60%, transparent 80%)',
                }}
              />

              {/* Rotating Vinyl Disc */}
              <div
                className="relative w-full h-full rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.9)] border border-[#D2B58C]/25 flex items-center justify-center vinyl-spin"
                style={{
                  animationPlayState: isPlayingCurrent && !reducedMotion ? 'running' : 'paused',
                  background:
                    'repeating-radial-gradient(circle at center, #14090E 0px, #14090E 2px, #210E17 3px, #090609 4.5px)',
                }}
              >
                {/* Subtle vinyl light sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full opacity-25"
                  style={{
                    background:
                      'conic-gradient(from 40deg, transparent 0deg, rgba(234,224,216,0.35) 35deg, transparent 75deg, transparent 180deg, rgba(210,181,140,0.28) 215deg, transparent 255deg)',
                  }}
                />

                {/* Center Album Artwork Label */}
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-[#090609] ring-1 ring-[#D2B58C]/60 overflow-hidden bg-[#30101D] flex items-center justify-center shadow-inner">
                  <AnimatePresence mode="wait">
                    {displaySong?.artworkUrl ? (
                      <motion.img
                        key={displaySong.id}
                        src={displaySong.artworkUrl}
                        alt={`${displaySong.title} album art`}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.35 }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Disc3 className="w-10 h-10 text-[#D2B58C]" />
                    )}
                  </AnimatePresence>
                  {/* Center spindle hole */}
                  <div className="absolute w-3.5 h-3.5 rounded-full bg-[#090609] border border-[#D2B58C]/70" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Track Details, Sound Waves, Transport Controls & Progress */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={displaySong?.id || 'empty'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-4"
              >
                {displaySong?.artworkUrl && (
                  <img
                    src={displaySong.artworkUrl}
                    alt={displaySong.title}
                    className="hidden sm:block w-16 h-16 rounded-xl object-cover border border-[#D2B58C]/35 shadow-lg shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#D2B58C]">
                    {isPlayingCurrent
                      ? 'Now Spinning · Official Preview'
                      : playlist.activeSong
                      ? 'Paused · Ready to Resume'
                      : 'Select a Track or Press Play'}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#EAE0D8] mt-1 truncate">
                    {displaySong?.title}
                  </h3>
                  <p className="text-sm text-[#956071] mt-1 truncate">
                    {displaySong?.artist} · {displaySong?.albumOrFilm}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Animated Sound Waves */}
            <div
              aria-hidden="true"
              className="h-9 flex items-end gap-1.5 px-1"
            >
              {WAVE_BARS.map((height, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-full bg-gradient-to-t from-[#641C35] via-[#956071] to-[#D2B58C] sound-wave-bar transition-all duration-300"
                  style={{
                    height: `${Math.round(height * 100)}%`,
                    animationPlayState: isPlayingCurrent && !reducedMotion ? 'running' : 'paused',
                    animationDelay: `${(idx % 6) * 0.14}s`,
                    opacity: isPlayingCurrent ? 0.95 : 0.25,
                    transform: isPlayingCurrent ? undefined : 'scaleY(0.22)',
                  }}
                />
              ))}
            </div>

            {/* Progress Bar & Time */}
            <div className="space-y-2">
              {playlist.hasError ? (
                <p className="text-xs text-[#D2B58C] italic">
                  Audio preview unavailable for this track right now.
                </p>
              ) : (
                <input
                  type="range"
                  min={0}
                  max={playlist.duration || 30}
                  step={0.1}
                  value={playlist.activeSong ? playlist.currentTime : 0}
                  onChange={(e) => {
                    if (playlist.activeSong) playlist.seek(Number(e.target.value));
                  }}
                  aria-label="Track progress"
                  className="w-full h-1.5 accent-[#D2B58C] cursor-pointer rounded-lg"
                  style={{
                    background: `linear-gradient(to right, #D2B58C ${progressPct}%, rgba(149,96,113,0.28) ${progressPct}%)`,
                  }}
                />
              )}
              <div className="flex items-center justify-between text-[11px] tabular-nums text-[#956071]">
                <span>{formatSec(playlist.activeSong ? playlist.currentTime : 0)}</span>
                <span>{formatSec(playlist.activeSong ? playlist.duration : 30)}</span>
              </div>
            </div>

            {/* Transport Controls: Previous / Play-Pause / Next */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous track"
                className="h-11 w-11 rounded-full border border-[#641C35] bg-[#1A0A11] text-[#EAE0D8] flex items-center justify-center hover:border-[#D2B58C] hover:bg-[#30101D] transition-colors"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleMainPlayPause}
                aria-label={isPlayingCurrent ? 'Pause track' : 'Play track'}
                className="h-14 w-14 rounded-full bg-[#D2B58C] text-[#090609] flex items-center justify-center shadow-[0_0_30px_rgba(210,181,140,0.35)] hover:bg-[#EAE0D8] transition-all"
              >
                {isPlayingCurrent ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next track"
                className="h-11 w-11 rounded-full border border-[#641C35] bg-[#1A0A11] text-[#EAE0D8] flex items-center justify-center hover:border-[#D2B58C] hover:bg-[#30101D] transition-colors"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tracklist Header & Add Song */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#EAE0D8]">Amala’s Tracklist 🎧</h3>
          <p className="text-xs text-[#956071] mt-0.5">
            Tap any track to spin it on the vinyl player
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleSongForm}
          className="inline-flex items-center gap-2 rounded-full border border-[#D2B58C]/45 px-4 py-1.5 text-xs tracking-[0.16em] uppercase text-[#EAE0D8] hover:border-[#D2B58C]"
        >
          <Plus className="w-3.5 h-3.5 text-[#D2B58C]" />
          <span>Add Song</span>
        </button>
      </div>

      {showSongForm && (
        <form
          onSubmit={onAddSong}
          className="glass-panel rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <input
            type="text"
            value={sTitle}
            onChange={(e) => setSTitle(e.target.value)}
            placeholder="Song Title"
            className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
          />
          <input
            type="text"
            value={sArtist}
            onChange={(e) => setSArtist(e.target.value)}
            placeholder="Artist"
            className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
          />
          <input
            type="text"
            value={sFilm}
            onChange={(e) => setSFilm(e.target.value)}
            placeholder="Film / Album"
            className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
          />
          <input
            type="url"
            value={sSpotify}
            onChange={(e) => setSSpotify(e.target.value)}
            placeholder="Spotify URL (optional)"
            className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
          />
          <input
            type="url"
            value={sYoutube}
            onChange={(e) => setSYoutube(e.target.value)}
            placeholder="YouTube URL (optional)"
            className="rounded-lg bg-[#090609]/80 border border-[#641C35]/50 px-3.5 py-2 text-sm text-[#EAE0D8]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#D2B58C] text-[#090609] px-5 py-2 text-xs font-medium tracking-[0.16em] uppercase"
          >
            Save Track
          </button>
        </form>
      )}

      {/* 7 Interactive Track Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {songs.map((song, idx) => {
          const isSelected = playlist.activeSong?.id === song.id;
          const isPlayingThis = isSelected && playlist.isPlaying;
          const isPlayable = Boolean(song.previewUrl);

          return (
            <button
              key={song.id}
              type="button"
              onClick={() => {
                if (isPlayable) void playlist.selectTrack(song);
              }}
              className={`text-left glass-panel rounded-2xl p-3.5 flex items-center justify-between gap-3.5 border transition-all duration-300 ${
                isSelected
                  ? 'border-[#D2B58C] bg-gradient-to-r from-[#4A1026]/85 to-[#1A0A11]/95 shadow-[0_0_28px_rgba(100,28,53,0.55)]'
                  : 'border-[#641C35]/40 hover:border-[#D2B58C]/55 hover:bg-[#30101D]/45'
              } ${!isPlayable ? 'opacity-75 cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-[#1A0A11] border border-[#641C35]/60 shrink-0 flex items-center justify-center">
                  {song.artworkUrl ? (
                    <img
                      src={song.artworkUrl}
                      alt={song.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Disc3 className="w-5 h-5 text-[#D2B58C]" />
                  )}
                  <div
                    className={`absolute inset-0 flex items-center justify-center bg-[#090609]/55 transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-0 hover:opacity-100'
                    }`}
                  >
                    {isPlayingThis ? (
                      <Pause className="w-4 h-4 text-[#D2B58C]" />
                    ) : (
                      <Play className="w-4 h-4 text-[#EAE0D8] ml-0.5" />
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#D2B58C] tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <p className="font-serif text-lg text-[#EAE0D8] truncate">{song.title}</p>
                  </div>
                  <p className="text-xs text-[#956071] truncate mt-0.5">
                    {song.artist} · {song.albumOrFilm}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {isPlayingThis ? (
                  <div className="flex items-end gap-0.5 h-4" aria-label="Playing">
                    <span className="w-1 bg-[#D2B58C] rounded-full sound-wave-bar h-3" />
                    <span
                      className="w-1 bg-[#D2B58C] rounded-full sound-wave-bar h-4"
                      style={{ animationDelay: '0.2s' }}
                    />
                    <span
                      className="w-1 bg-[#D2B58C] rounded-full sound-wave-bar h-2.5"
                      style={{ animationDelay: '0.4s' }}
                    />
                  </div>
                ) : !isPlayable ? (
                  <span className="text-[10px] tracking-[0.14em] uppercase text-[#956071]">
                    Unavailable
                  </span>
                ) : null}

                {song.spotifyUrl && (
                  <a
                    href={song.spotifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full border border-[#641C35]/60 px-2.5 py-1 text-[10px] uppercase text-[#EAE0D8]"
                  >
                    Spotify <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {song.youtubeUrl && (
                  <a
                    href={song.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-full border border-[#641C35]/60 px-2.5 py-1 text-[10px] uppercase text-[#EAE0D8]"
                  >
                    YouTube <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

