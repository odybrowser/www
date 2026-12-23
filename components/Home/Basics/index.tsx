"use client";

import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState } from "react";
import { Recording } from "@/components/Recording";
import { styles } from "./styles";

const gestures = [
  { id: "click", action: "Click", symbol: "", result: "Current tab", x: "19%", y: "38%" },
  { id: "command", action: "Command-click", symbol: "⌘", result: "Background tab", x: "55%", y: "58.5%" },
  { id: "shift", action: "Shift-click", symbol: "⇧", result: "Peek", x: "31%", y: "49%" },
  { id: "option", action: "Option-click", symbol: "⌥", result: "Split View", x: "61%", y: "50%" },
];

type DemoProps = {
  gesture: (typeof gestures)[number];
  play: (video: HTMLVideoElement) => void;
};

function showResult(video: HTMLVideoElement | null) {
  // Reloading a playing video restores its poster immediately, even mid-gesture.
  if (video && !video.paused) video.load();
}

function LinkDemo({ gesture, play }: DemoProps) {
  const { id, action, symbol, result, x, y } = gesture;
  const path = `/clips/basics/${id}`;
  const video = useRef<HTMLVideoElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const [phase, setPhase] = useState<"idle" | "playing" | "ended">("idle");
  const playing = phase === "playing";

  function reset() {
    clearTimeout(hoverTimer.current);
    showResult(video.current);
  }

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  return (
    <button
      type="button"
      {...stylex.props(styles.demo)}
      aria-label={`${playing ? "Stop" : "Play"} ${action} demo, ${result}`}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        hoverTimer.current = window.setTimeout(() => {
          if (document.hidden || !video.current) return;
          if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) play(video.current);
        }, 160);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") reset();
      }}
      onBlur={reset}
      onClick={() => {
        clearTimeout(hoverTimer.current);
        if (video.current?.paused) play(video.current);
        else showResult(video.current);
      }}
    >
      <span {...stylex.props(styles.frame)}>
        <Recording
          ref={video}
          loop={false}
          {...stylex.props(styles.video)}
          clip={{ mp4: `${path}.mp4`, poster: `${path}.webp` }}
          aria-hidden="true"
          onPlay={() => setPhase("playing")}
          onPause={() => setPhase("idle")}
          onEnded={() => setPhase("ended")}
          onEmptied={() => setPhase("idle")}
        />
        <span
          aria-hidden="true"
          style={{ left: x, top: y }}
          {...stylex.props(styles.marker, playing && styles.hidden, phase === "ended" && styles.pulse)}
        />
        <span aria-hidden="true" {...stylex.props(styles.indicator)}>
          <svg aria-hidden="true" width="52%" viewBox="0 0 24 24" fill="currentColor">
            <path d={playing ? "M5 5h14v14H5z" : "M6 4v16l14-8z"} />
          </svg>
        </span>
      </span>
      <span {...stylex.props(styles.result)}>{result}</span>
      <span {...stylex.props(styles.gesture)}>
        {symbol && <span aria-hidden="true">{symbol}</span>}
        {action}
      </span>
    </button>
  );
}

export function Basics() {
  const active = useRef<HTMLVideoElement | null>(null);

  function play(video: HTMLVideoElement) {
    if (active.current !== video) showResult(active.current);
    active.current = video;
    void video.play().catch(() => {});
  }

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => showResult(active.current);
    motion.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      motion.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);

  return (
    <section id="basics" aria-labelledby="basics-title" {...stylex.props(styles.section)}>
      <header>
        <span {...stylex.props(styles.series)}>Ody Basics &nbsp;/&nbsp; 01</span>
        <h2 id="basics-title" {...stylex.props(styles.title)}>
          One link. <i {...stylex.props(styles.emphasis)}>Four ways.</i>
        </h2>
      </header>
      <div {...stylex.props(styles.grid)}>
        {gestures.map((gesture) => (
          <LinkDemo key={gesture.id} gesture={gesture} play={play} />
        ))}
      </div>
    </section>
  );
}
