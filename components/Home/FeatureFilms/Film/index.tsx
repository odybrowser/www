import * as stylex from "@stylexjs/stylex";
import { useRef, useState } from "react";
import { Recording } from "@/components/Recording";
import type { PREVIEWS } from "@/lib/features";
import { styles } from "./styles";

type FilmProps = {
  preview: (typeof PREVIEWS)[number];
  onToggle: (video: HTMLVideoElement) => void;
};

export function Film({ preview, onToggle }: FilmProps) {
  const { id, name, title, text } = preview;
  const isPeek = id === "peek";
  const path = `/clips/milos/${id}`;
  const video = useRef<HTMLVideoElement>(null);
  const progress = useRef<SVGCircleElement>(null);
  const [action, setAction] = useState("Play");

  return (
    <article {...stylex.props(styles.film, isPeek && styles.peek)}>
      <Recording
        {...stylex.props(styles.video)}
        ref={video}
        clip={{ webm: `${path}.webm`, mp4: `${path}.mp4`, poster: `${path}.webp` }}
        loop={false}
        aria-hidden="true"
        onPlay={() => setAction("Pause")}
        onPause={() => setAction("Resume")}
        onEnded={() => setAction("Replay")}
        onTimeUpdate={({ currentTarget }) => {
          const { currentTime, duration } = currentTarget;
          if (duration)
            progress.current?.setAttribute("stroke-dashoffset", String(100 - (100 * currentTime) / duration));
        }}
      />
      <div {...stylex.props(styles.byline, isPeek && styles.peekByline)}>
        <h2 {...stylex.props(styles.title)}>
          {`${title[0]} `}
          <i {...stylex.props(styles.emphasis)}>{title[1]}</i>
        </h2>
        <button
          {...stylex.props(styles.control)}
          type="button"
          aria-label={`${action} ${name}`}
          onClick={() => video.current && onToggle(video.current)}
        >
          <svg {...stylex.props(styles.icon)} viewBox="0 0 44 44" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="22" cy="22" r="20" strokeOpacity=".28" strokeWidth="1.5" />
            <circle
              {...stylex.props(styles.progress)}
              ref={progress}
              cx="22"
              cy="22"
              r="20"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset="100"
              strokeWidth="2"
              transform="rotate(-90 22 22)"
            />
            {action === "Pause" ? (
              <path d="M18.5 15v14m7-14v14" strokeWidth="4" />
            ) : action === "Replay" ? (
              <path d="M15 21a7 7 0 1 1 1 5m-1-10v5h5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M17.5 14.8 29 22l-11.5 7.2Z" fill="currentColor" strokeLinejoin="round" strokeWidth="1.6" />
            )}
          </svg>
        </button>
      </div>
      <p {...stylex.props(styles.description, isPeek && styles.peekDescription)}>{text}</p>
    </article>
  );
}
