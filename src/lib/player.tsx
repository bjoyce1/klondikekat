import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PREVIEW_SECONDS } from "@/lib/music-catalog";

export type Track = {
  title: string;
  image: string;
  audioUrl?: string | undefined;
  credit?: string | undefined;
  /** Seconds the preview may run. Defaults to the 60-second store preview. */
  limit?: number | undefined;
};

type PlayerState = {
  active: Track | null;
  playing: boolean;
  pending: boolean;
  elapsed: number;
  duration: number;
  error: boolean;
  queue: Track[];
  toggle: (track: Track, queue?: Track[]) => void;
  seek: (seconds: number) => void;
  next: () => void;
  close: () => void;
  isActive: (track: Track) => boolean;
};

const PlayerContext = createContext<PlayerState | null>(null);

/** One media element owns every preview on the site, so playback survives route changes. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const source = useRef<string | null>(null);
  const request = useRef(0);
  const loading = useRef(false);
  const limit = useRef(PREVIEW_SECONDS);
  const [active, setActive] = useState<Track | null>(null);
  const [queue, setQueue] = useState<Track[]>([]);
  const [playing, setPlaying] = useState(false);
  const [pending, setPending] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(PREVIEW_SECONDS);
  const [error, setError] = useState(false);

  useEffect(() => {
    const media = audioRef.current;
    if (!media) return;
    let frame = 0;
    const tick = () => {
      if (!source.current) return;
      if (media.currentTime >= limit.current) {
        media.pause();
        if (media.currentTime > limit.current) media.currentTime = limit.current;
      }
      setElapsed(Math.min(media.currentTime, limit.current));
      if (!media.paused) frame = requestAnimationFrame(tick);
    };
    const onPlay = () => {
      loading.current = false;
      setPending(false);
      setPlaying(true);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      cancelAnimationFrame(frame);
    };
    const onMetadata = () => {
      const cap = active?.limit ?? PREVIEW_SECONDS;
      limit.current =
        Number.isFinite(media.duration) && media.duration > 0 ? Math.min(cap, media.duration) : cap;
      setDuration(limit.current);
    };
    const onEnded = () => {
      onPause();
      setElapsed(limit.current);
    };
    const onError = () => {
      if (!source.current) return;
      loading.current = false;
      setPending(false);
      setPlaying(false);
      setError(true);
      cancelAnimationFrame(frame);
    };
    media.addEventListener("playing", onPlay);
    media.addEventListener("pause", onPause);
    media.addEventListener("loadedmetadata", onMetadata);
    media.addEventListener("ended", onEnded);
    media.addEventListener("error", onError);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("playing", onPlay);
      media.removeEventListener("pause", onPause);
      media.removeEventListener("loadedmetadata", onMetadata);
      media.removeEventListener("ended", onEnded);
      media.removeEventListener("error", onError);
    };
  }, [active]);

  // Reserve room for the dock so it never covers page content.
  useEffect(() => {
    document.documentElement.style.setProperty("--dock-h", active ? "4.5rem" : "0px");
  }, [active]);

  const toggle = useCallback(
    async (track: Track, nextQueue?: Track[]) => {
      const media = audioRef.current;
      if (!media || !track.audioUrl) return;
      if (nextQueue) setQueue(nextQueue.filter((t) => t.audioUrl));
      const attempt = ++request.current;
      if (source.current === track.audioUrl && (!media.paused || loading.current)) {
        media.pause();
        loading.current = false;
        setPending(false);
        return;
      }
      if (source.current !== track.audioUrl || error) {
        media.pause();
        source.current = track.audioUrl;
        media.src = track.audioUrl;
        limit.current = track.limit ?? PREVIEW_SECONDS;
        setDuration(limit.current);
        setElapsed(0);
        setActive(track);
      }
      if (media.currentTime >= limit.current) {
        media.currentTime = 0;
        setElapsed(0);
      }
      setError(false);
      loading.current = true;
      setPending(true);
      try {
        await media.play();
      } catch (reason) {
        if (attempt !== request.current) return;
        loading.current = false;
        setPending(false);
        setPlaying(false);
        if (!(reason instanceof DOMException && reason.name === "AbortError")) setError(true);
      }
    },
    [error],
  );

  const seek = useCallback((value: number) => {
    const media = audioRef.current;
    if (!media || media.readyState < 1) return;
    media.currentTime = Math.max(0, Math.min(limit.current, value));
    setElapsed(media.currentTime);
  }, []);

  const close = useCallback(() => {
    request.current += 1;
    source.current = null;
    loading.current = false;
    const media = audioRef.current;
    media?.pause();
    media?.removeAttribute("src");
    media?.load();
    setActive(null);
    setPlaying(false);
    setPending(false);
    setElapsed(0);
    setError(false);
  }, []);

  const next = useCallback(() => {
    if (!active || queue.length < 2) return;
    const index = queue.findIndex((t) => t.audioUrl === active.audioUrl);
    const nextTrack = queue[(index + 1) % queue.length];
    if (nextTrack) void toggle(nextTrack);
  }, [active, queue, toggle]);

  const isActive = useCallback(
    (track: Track) => !!active && !!track.audioUrl && active.audioUrl === track.audioUrl,
    [active],
  );

  const value = useMemo<PlayerState>(
    () => ({ active, playing, pending, elapsed, duration, error, queue, toggle, seek, next, close, isActive }),
    [active, playing, pending, elapsed, duration, error, queue, toggle, seek, next, close, isActive],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="none" className="hidden" />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}
