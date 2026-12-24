"use client";

import * as stylex from "@stylexjs/stylex";
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { Recording } from "@/components/Recording";
import type { ClipAsset } from "@/lib/clips";
import { styles } from "./styles";

const Active = createContext<{ current: HTMLVideoElement | null }>({ current: null });

export function Demos({ children }: { children: ReactNode }) {
  const active = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => active.current?.pause();
    motion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      motion.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, []);
  return <Active value={active}>{children}</Active>;
}

type Props = { clip: ClipAsset; label: string; poster?: string; style?: stylex.StyleXStyles };

export function Demo({ clip, label, poster = clip.poster, style }: Props) {
  const active = useContext(Active);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  function play() {
    const player = video.current;
    if (!player) return;
    if (active.current !== player) active.current?.pause();
    active.current = player;
    player.currentTime = 0;
    void player.play().catch(() => setPlaying(false));
  }

  return (
    <button
      type="button"
      aria-label={`${playing ? "Stop" : "Play"} ${label} demo`}
      {...stylex.props(styles.frame, style)}
      onClick={() => (video.current?.paused ? play() : video.current?.pause())}
      onPointerEnter={({ pointerType }) => {
        if (pointerType === "mouse" && matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches)
          play();
      }}
      onPointerLeave={({ pointerType }) => {
        if (pointerType === "mouse") video.current?.pause();
      }}
      onBlur={() => video.current?.pause()}
    >
      <img src={poster} loading="lazy" alt="" {...stylex.props(styles.poster)} />
      <Recording
        ref={video}
        clip={clip}
        loop={false}
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        {...stylex.props(styles.video, playing && styles.visible)}
      />
    </button>
  );
}
