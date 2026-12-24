import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Recording } from "@/components/Recording";
import type { ClipAsset } from "@/lib/clips";

export const Films = createContext<Record<string, ClipAsset>>({});
export const Playing = createContext<{ current: HTMLVideoElement | null }>({ current: null });

export function Demo({ name, label }: { name: string; label: string }) {
  const clip = useContext(Films)[name];
  const active = useContext(Playing);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
    });
    observer.observe(player);
    const pause = () => player.pause();
    document.addEventListener("visibilitychange", pause);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pause);
      if (active.current === player) active.current = null;
    };
  }, [active]);
  function play() {
    const player = video.current;
    if (!player) return;
    if (active.current !== player) active.current?.pause();
    active.current = player;
    player.currentTime = 0;
    void player.play().catch(() => setPlaying(false));
  }
  if (!clip) return null;
  return (
    <button
      type="button"
      className={playing ? "shot film playing" : "shot film"}
      aria-label={`${playing ? "Stop" : "Play"} demo – ${label}`}
      onClick={() => (video.current?.paused ? play() : video.current?.pause())}
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches
        )
          play();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") video.current?.pause();
      }}
      onBlur={() => video.current?.pause()}
    >
      <img src={clip.poster} alt="" loading={name.startsWith("basics/") ? "eager" : "lazy"} />
      <Recording
        clip={clip}
        ref={video}
        loop={false}
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </button>
  );
}
