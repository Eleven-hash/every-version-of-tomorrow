import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';
import type { AudioState } from '../hooks/useAudioController';

interface AudioPlayerPillProps {
  audio: AudioState & {
    togglePlay: () => void;
    toggleMute: () => void;
    setVolume: (v: number) => void;
    seek: (t: number) => void;
  };
  hasEntered: boolean;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function AudioPlayerPill({ audio, hasEntered }: AudioPlayerPillProps) {
  if (!hasEntered) return null;

  const progressPct =
    audio.duration > 0 ? Math.min(100, (audio.currentTime / audio.duration) * 100) : 0;

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)]">
      <div className="glass-panel rounded-full px-3 py-2 flex items-center gap-2.5 sm:gap-3 shadow-[0_12px_40px_rgba(0,0,0,0.85)] border border-[var(--theme-wine-burgundy)]/60">
        <button
          type="button"
          onClick={audio.togglePlay}
          aria-label={audio.isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
          className="h-10 w-10 sm:h-8 sm:w-8 rounded-full bg-[var(--theme-deep-burgundy)] border border-[var(--theme-champagne)]/45 flex items-center justify-center text-[var(--theme-ivory)] hover:bg-[var(--theme-wine-burgundy)] transition-colors shrink-0"
        >
          {audio.isPlaying ? <Pause className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> : <Play className="w-4 h-4 sm:w-3.5 sm:h-3.5 ml-0.5" />}
        </button>

        <div className="flex flex-col min-w-[110px] sm:min-w-[150px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] tracking-[0.18em] uppercase text-[var(--theme-champagne)] flex items-center gap-1.5 truncate">
              <Music className="w-3 h-3 shrink-0" />
              <span>Soundtrack</span>
            </span>
            <span className="text-[10px] text-[var(--theme-muted-rose)] tabular-nums">
              {formatTime(audio.currentTime)}
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={audio.duration || 100}
            value={audio.currentTime}
            onChange={(e) => audio.seek(Number(e.target.value))}
            aria-label="Seek soundtrack"
            className="mt-1 h-1 w-full accent-[var(--theme-champagne)] cursor-pointer rounded-lg"
            style={{
              background: `linear-gradient(to right, var(--theme-wine-burgundy) ${progressPct}%, rgba(149,96,113,0.22) ${progressPct}%)`,
            }}
          />
        </div>

        <button
          type="button"
          onClick={audio.toggleMute}
          aria-label={audio.isMuted ? 'Unmute soundtrack' : 'Mute soundtrack'}
          className="h-9 w-9 sm:h-auto sm:w-auto flex items-center justify-center text-[#956071] hover:text-[#EAE0D8] transition-colors shrink-0"
        >
          {audio.isMuted || audio.volume === 0 ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={audio.isMuted ? 0 : audio.volume}
          onChange={(e) => audio.setVolume(Number(e.target.value))}
          aria-label="Soundtrack volume"
          className="hidden sm:block w-14 h-1 accent-[#D2B58C] cursor-pointer"
        />
      </div>
    </div>
  );
}
