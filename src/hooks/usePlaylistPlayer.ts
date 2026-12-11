import { useCallback, useEffect, useRef, useState } from 'react';
import type { SongItem } from '../data/experienceData';

export interface PlaylistPlayerState {
  activeSong: SongItem | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  hasError: boolean;
}

export function usePlaylistPlayer(onBeforePlay?: () => void) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const onBeforePlayRef = useRef(onBeforePlay);
  onBeforePlayRef.current = onBeforePlay;

  const [state, setState] = useState<PlaylistPlayerState>({
    activeSong: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    hasError: false,
  });

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audioRef.current = audio;

    const onLoadedMetadata = () => {
      setState((prev) => ({
        ...prev,
        duration: Number.isFinite(audio.duration) ? audio.duration : 30,
      }));
    };

    const onTimeUpdate = () => {
      setState((prev) => ({ ...prev, currentTime: audio.currentTime }));
    };

    const onPlay = () => setState((prev) => ({ ...prev, isPlaying: true, hasError: false }));
    const onPause = () => setState((prev) => ({ ...prev, isPlaying: false }));
    const onEnded = () =>
      setState((prev) => ({ ...prev, isPlaying: false, currentTime: 0 }));
    const onError = () =>
      setState((prev) => ({ ...prev, isPlaying: false, hasError: true }));

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.src = '';
    };
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const selectTrack = useCallback(
    async (song: SongItem) => {
      const audio = audioRef.current;
      if (!audio) return;

      // Tapping the currently active song toggles play/pause
      if (state.activeSong?.id === song.id) {
        if (audio.paused) {
          onBeforePlayRef.current?.();
          try {
            await audio.play();
          } catch {
            setState((prev) => ({ ...prev, hasError: true }));
          }
        } else {
          audio.pause();
        }
        return;
      }

      // Stop previous track before switching
      audio.pause();
      audio.currentTime = 0;

      if (!song.previewUrl) {
        setState({
          activeSong: song,
          isPlaying: false,
          currentTime: 0,
          duration: 0,
          hasError: true,
        });
        return;
      }

      onBeforePlayRef.current?.();
      audio.src = song.previewUrl;
      setState({
        activeSong: song,
        isPlaying: false,
        currentTime: 0,
        duration: 30,
        hasError: false,
      });

      try {
        await audio.play();
      } catch {
        setState((prev) => ({ ...prev, isPlaying: false, hasError: true }));
      }
    },
    [state.activeSong?.id]
  );

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !state.activeSong) return;
    if (audio.paused) {
      onBeforePlayRef.current?.();
      try {
        await audio.play();
      } catch {
        setState((prev) => ({ ...prev, hasError: true }));
      }
    } else {
      audio.pause();
    }
  }, [state.activeSong]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    const clamped = Math.max(0, Math.min(audio.duration, time));
    audio.currentTime = clamped;
    setState((prev) => ({ ...prev, currentTime: clamped }));
  }, []);

  return {
    ...state,
    selectTrack,
    togglePlayPause,
    pause,
    seek,
  };
}

