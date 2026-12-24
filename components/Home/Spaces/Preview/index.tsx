"use client";

import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState } from "react";
import { Recording } from "@/components/Recording";
import { useFilmPlayback } from "../../useFilmPlayback";
import { styles } from "./styles";

const wide = "(width > 560px) and (orientation: landscape)";
const reduced = "(prefers-reduced-motion: reduce)";

function Film({ path }: { path: string }) {
  const { section, toggle } = useFilmPlayback();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <figure ref={section} {...stylex.props(styles.film)}>
      <Recording
        ref={video}
        {...stylex.props(styles.video)}
        clip={{ mp4: `${path}.mp4`, webm: `${path}.webm`, poster: `${path}.webp` }}
        aria-hidden="true"
        disablePictureInPicture
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        {...stylex.props(styles.control)}
        aria-label={`${playing ? "Pause" : "Play"} Ody browser demo`}
        onClick={() => video.current && toggle(video.current)}
      >
        <svg {...stylex.props(styles.icon)} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M10 9h4v14h-4zm8 0h4v14h-4z" : "M11 8v16l13-8z"} />
        </svg>
      </button>
    </figure>
  );
}

export function Preview() {
  const [path, setPath] = useState<string | null>(null);

  useEffect(() => {
    const landscape = matchMedia(wide);
    const motion = matchMedia(reduced);
    function update() {
      setPath(motion.matches ? null : landscape.matches ? "/hero/journey" : "/hero/journey-narrow");
    }
    update();
    landscape.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      landscape.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div {...stylex.props(styles.browser)}>
      <picture>
        <source media={`${reduced} and ${wide}`} srcSet="/hero/weekend.webp" width={2040} height={1226} />
        <source media={reduced} srcSet="/hero/weekend-narrow.webp" width={1316} height={1128} />
        <source media={wide} srcSet="/hero/journey.webp" width={2040} height={1226} />
        <img
          {...stylex.props(styles.window)}
          src="/hero/journey-narrow.webp"
          width={1316}
          height={1128}
          fetchPriority="high"
          alt="Ody’s sidebar keeps work and weekend tabs in separate Spaces."
        />
      </picture>
      {path && <Film key={path} path={path} />}
    </div>
  );
}
