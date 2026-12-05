"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { PREVIEWS } from "@/lib/features";
import { Fit } from "./Fit";
import { Concert, Recipe } from "./pages";
import { Pip, Win } from "./Window";

/** How long a preview shows its starting state, then its finished one, before going round again. */
const BEFORE_MS = 1200;
const AFTER_MS = 2600;

/** A full-size window, 820 × 560, drawn smaller. */
const shot = (left: number, top: number, scale: number, children: ReactNode) => (
  <div className="shot" style={{ left, top, transform: `scale(${scale})` }}>
    {children}
  </div>
);

/** Drawings 800 × 420, keyed by feature. `done` is the finished state, which is also the still. */
const SCENES: Record<string, (done: boolean, playing: boolean) => ReactNode> = {
  spaces: (done, playing) => (
    <>
      <div className={playing ? "take hide" : "take"}>
        {shot(294, 8, 0.58, <Win si={1} />)}
        {shot(30, 86, 0.58, <Win si={0} />)}
      </div>
      <div className={playing ? "take" : "take hide"}>
        {shot(
          113,
          14,
          0.7,
          <div className="swipe">
            <div className={done ? "off left" : undefined}>
              <Win si={1} />
            </div>
            <div className={done ? undefined : "off right"}>
              <Win si={0} />
            </div>
          </div>,
        )}
      </div>
    </>
  ),
  peek: (done) => shot(113, 14, 0.7, <Win si={0} peek={done ? "shown" : "hidden"} />),
  "picture-in-picture": (done) => (
    <>
      {shot(
        46,
        12,
        0.68,
        <Win si={0} selected={done ? 1 : 2}>
          {done ? <Recipe /> : <Concert />}
        </Win>,
      )}
      <Pip hidden={!done} style={{ left: 474, top: 244, width: 270, height: 152 }} />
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
    <video ref={ref} className="clip" src={`/clips/${id}.mp4#t=0.001`} muted loop playsInline preload="metadata" />
  );
}

/** `clips` lists the features that have a recording, which then plays in place of the drawing. */
export function Previews({ clips }: { clips: string[] }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (playing === null) return;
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
      <article
        className="story"
        key={id}
        onPointerLeave={() => on && !pinned && stop()}
        onKeyDown={(event) => event.key === "Escape" && on && stop()}
      >
        <div
          className="stage"
          data-id={id}
          onPointerEnter={(event) => {
            if (on || event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
          <button type="button" tabIndex={-1} aria-label={`Play or stop the ${name} preview`} onClick={toggle} />
        </div>
        <div className="sheet">
          <span className="name">{name}</span>
          <h3>
            {title[0]}
            <br />
            {title[1]}
          </h3>
          <p>{text}</p>
          <button type="button" className="play" aria-pressed={on} onClick={toggle}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="11.5" />
              {on ? <rect x="8" y="8" width="8" height="8" rx="1" /> : <path d="M9.5 7.5 17 12l-7.5 4.5Z" />}
            </svg>
            {on ? "Stop preview" : "Play preview"}
          </button>
        </div>
      </article>
    );
  });
}
