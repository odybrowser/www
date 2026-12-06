import { useEffect, useState } from "react";

/** How long a preview shows its starting state, then its finished one, before going round again. */
const BEFORE_MS = 1200;
const AFTER_MS = 2600;
const CALM = "(prefers-reduced-motion: reduce)";

/**
 * Which preview plays, and whether its drawing shows the finished state. Hover plays a preview until the
 * pointer leaves; a click pins it until it's clicked again. Escape stops it, wherever focus is.
 * With reduced motion, hover does nothing and the drawing holds its starting state until it's stopped.
 */
export function usePreviewPlayback() {
  const [playing, setPlaying] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const [done, setDone] = useState(true);

  const play = (i: number, pin: boolean) => {
    setPlaying(i);
    setPinned(pin);
    setDone(false);
  };

  const stop = () => {
    setPlaying(null);
    setPinned(false);
    setDone(true);
  };

  useEffect(() => {
    if (playing === null || matchMedia(CALM).matches) return;
    const timer = setTimeout(() => setDone(!done), done ? AFTER_MS : BEFORE_MS);
    return () => clearTimeout(timer);
  }, [playing, done]);

  useEffect(() => {
    if (playing === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPlaying(null);
      setPinned(false);
      setDone(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [playing]);

  return {
    playing,
    done,
    hover: (i: number) => playing !== i && !matchMedia(CALM).matches && play(i, false),
    leave: (i: number) => playing === i && !pinned && stop(),
    toggle: (i: number) => (playing === i ? stop() : play(i, true)),
  };
}
