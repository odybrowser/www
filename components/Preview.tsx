"use client";

import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { PREVIEWS } from "@/lib/features";
import { color, font, home, media } from "@/styles/tokens.stylex";
import { Fit } from "./Fit";
import { Concert, Recipe } from "./pages";
import { Pip, place, Win } from "./Window";

const u = home.u;
const PHONE = "@media (max-width: 820px)";

const styles = stylex.create({
  story: {
    display: { default: "grid", [PHONE]: "block" },
    gridTemplateColumns: "53% 47%",
    alignItems: "center",
    margin: { default: `0 max(16px, calc(6.2 * ${u}))`, [PHONE]: `0 ${home.edge}` },
    padding: { default: `calc(1.7 * ${u}) 0`, [PHONE]: "12px 0 20px" },
  },
  first: {
    gridArea: "1 / 1",
  },
  second: {
    gridArea: "1 / 2",
  },
  stage: {
    position: "relative",
    isolation: "isolate",
    minWidth: 0,
    borderRadius: `max(8px, calc(0.7 * ${u}))`,
    overflow: "hidden",
    "::before": {
      content: '""',
      position: "absolute",
      zIndex: -1,
      inset: 0,
      backgroundImage: "radial-gradient(closest-side, rgba(237, 223, 207, 0.73), transparent)",
    },
  },
  stageCool: {
    "::before": {
      backgroundImage: "radial-gradient(closest-side, rgba(217, 231, 224, 0.69), transparent)",
    },
  },
  cover: {
    position: "absolute",
    inset: 0,
    appearance: "none",
    borderStyle: "none",
    padding: 0,
    backgroundColor: "transparent",
    cursor: "pointer",
  },
  clip: {
    display: "block",
    width: "100%",
    height: "100%",
    aspectRatio: "800 / 420",
    objectFit: "cover",
    objectPosition: "center top",
  },
  window: {
    boxShadow: "0 22px 50px -28px rgba(64, 36, 73, 0.4), 0 0 0 1px rgba(64, 36, 73, 0.14)",
  },
  shot: (left: number, top: number, transform: string) => ({
    position: "absolute",
    left,
    top,
    width: 820,
    height: 560,
    transformOrigin: "0 0",
    transform,
  }),
  take: {
    position: "absolute",
    inset: 0,
    transition: { default: "opacity 0.3s", [media.calm]: "none" },
  },
  // One Space leaving as the next arrives: the window's colour blends while the sidebar slides.
  swipe: {
    position: "absolute",
    inset: 0,
    transition: { default: "opacity 0.7s", [media.calm]: "none" },
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
  },
  away: {
    opacity: 0,
  },

  sheet: {
    padding: { default: `calc(2 * ${u}) calc(4 * ${u})`, [PHONE]: "16px 0 0" },
  },
  name: {
    display: "block",
    font: `560 max(14px, calc(1.3 * ${u})) / 1.1 ${font.sans}`,
    color: "#716b60",
    marginBottom: `max(8px, calc(1.1 * ${u}))`,
  },
  title: {
    font: `400 max(34px, calc(4.3 * ${u})) / 1 ${font.serif}`,
    letterSpacing: "-0.028em",
    margin: 0,
  },
  text: {
    font: `max(16px, calc(1.45 * ${u})) / 1.42 ${font.sans}`,
    maxWidth: "21.4em",
    margin: `max(10px, calc(1.25 * ${u})) 0 max(14px, calc(1.35 * ${u}))`,
  },
  play: {
    appearance: "none",
    borderStyle: "none",
    padding: 0,
    backgroundColor: "transparent",
    color: "inherit",
    display: "flex",
    alignItems: "center",
    gap: "0.6em",
    cursor: "pointer",
    font: `650 max(15px, calc(1.15 * ${u})) / 1 ${font.sans}`,
    outline: { default: null, ":focus-visible": `2px solid ${color.ink}` },
    outlineOffset: 4,
  },
  playIcon: {
    width: "1.55em",
    height: "1.55em",
    fill: "currentColor",
  },
  playRing: {
    fill: "none",
    stroke: "#746b7e",
  },
});

/** How long a preview shows its starting state, then its finished one, before going round again. */
const BEFORE_MS = 1200;
const AFTER_MS = 2600;
const CALM = "(prefers-reduced-motion: reduce)";

/** A full-size window, 820 × 560, drawn smaller. */
const shot = (left: number, top: number, scale: number, children: ReactNode) => (
  <div {...stylex.props(styles.shot(left, top, `scale(${scale})`))}>{children}</div>
);

/** Drawings 800 × 420, keyed by feature. `done` is the finished state, which is also the still. */
const SCENES: Record<string, (done: boolean, playing: boolean) => ReactNode> = {
  spaces: (done, playing) => (
    <>
      <div {...stylex.props(styles.take, playing && styles.hidden)}>
        {shot(294, 8, 0.58, <Win si={1} style={styles.window} />)}
        {shot(30, 86, 0.58, <Win si={0} style={styles.window} />)}
      </div>
      <div {...stylex.props(styles.take, !playing && styles.hidden)}>
        {shot(
          113,
          14,
          0.7,
          <>
            <div {...stylex.props(styles.swipe, done && styles.away)}>
              <Win si={1} slide={done ? "left" : "in"} style={styles.window} />
            </div>
            <div {...stylex.props(styles.swipe, !done && styles.away)}>
              <Win si={0} slide={done ? "in" : "right"} style={styles.window} />
            </div>
          </>,
        )}
      </div>
    </>
  ),
  peek: (done) => shot(113, 14, 0.7, <Win si={0} peek={done ? "shown" : "hidden"} style={styles.window} />),
  "picture-in-picture": (done) => (
    <>
      {shot(
        46,
        12,
        0.68,
        <Win si={0} selected={done ? 1 : 2} style={styles.window}>
          {done ? <Recipe /> : <Concert />}
        </Win>,
      )}
      <Pip hidden={!done} style={place.at(474, 244, 270, 152)} />
    </>
  ),
};

function Clip({ id, playing }: { id: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing) {
      void video.play();
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [playing]);
  // The fragment makes Safari draw the first frame of a video that hasn't played.
  return (
    <video
      ref={ref}
      {...stylex.props(styles.clip)}
      src={`/clips/${id}.mp4#t=0.001`}
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}

/** `clips` lists the features that have a recording, which then plays in place of the drawing. */
export function Previews({ clips }: { clips: string[] }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (playing === null) return;
    // With reduced motion the drawing holds its starting state until the visitor presses Stop.
    if (matchMedia(CALM).matches) {
      setDone(false);
      return () => setDone(true);
    }
    let timer: ReturnType<typeof setTimeout>;
    const step = (next: boolean) => {
      setDone(next);
      timer = setTimeout(() => step(!next), next ? AFTER_MS : BEFORE_MS);
    };
    step(false);
    return () => {
      clearTimeout(timer);
      setDone(true);
    };
  }, [playing]);

  useEffect(() => {
    if (playing === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPlaying(null);
      setPinned(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [playing]);

  const stop = () => {
    setPlaying(null);
    setPinned(false);
  };

  return PREVIEWS.map(({ id, name, title, text }, i) => {
    const on = playing === i;
    const toggle = () => {
      setPlaying(on ? null : i);
      setPinned(!on);
    };
    return (
      <article {...stylex.props(styles.story)} key={id} onPointerLeave={() => on && !pinned && stop()}>
        <div
          {...stylex.props(styles.stage, id === "peek" && styles.stageCool, i % 2 === 1 && styles.second)}
          onPointerEnter={(event) => {
            if (on || event.pointerType !== "mouse" || matchMedia(CALM).matches) return;
            setPlaying(i);
            setPinned(false);
          }}
        >
          <div aria-hidden="true">
            {clips.includes(id) ? (
              <Clip id={id} playing={on} />
            ) : (
              <Fit w={800} h={420}>
                {SCENES[id](on ? done : true, on)}
              </Fit>
            )}
          </div>
          <button
            type="button"
            {...stylex.props(styles.cover)}
            tabIndex={-1}
            aria-label={`Play or stop the ${name} preview`}
            onClick={toggle}
          />
        </div>
        <div {...stylex.props(styles.sheet, i % 2 === 1 && styles.first)}>
          <span {...stylex.props(styles.name)}>{name}</span>
          <h3 {...stylex.props(styles.title)}>
            {title[0]}
            <br />
            {title[1]}
          </h3>
          <p {...stylex.props(styles.text)}>{text}</p>
          <button type="button" {...stylex.props(styles.play)} aria-pressed={on} onClick={toggle}>
            <svg viewBox="0 0 24 24" aria-hidden="true" {...stylex.props(styles.playIcon)}>
              <circle cx="12" cy="12" r="11.5" {...stylex.props(styles.playRing)} />
              {on ? <rect x="8" y="8" width="8" height="8" rx="1" /> : <path d="M9.5 7.5 17 12l-7.5 4.5Z" />}
            </svg>
            {on ? "Stop preview" : "Play preview"}
          </button>
        </div>
      </article>
    );
  });
}
