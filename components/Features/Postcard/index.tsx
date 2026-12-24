import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState } from "react";
import { Fit } from "@/components/Fit";
import { Recording } from "@/components/Recording";
import { INVENTORY } from "@/lib/site";
import { category, type Entry, statuses } from "../entries";
import { SCENES } from "./Scenes";
import { stamps, styles } from "./styles";

type Props = { entry: Entry; play?: boolean };

export function Postcard({ entry, play }: Props) {
  const { detail, clip, feature, note, status, section } = entry;
  const id = detail?.id;
  const title = detail?.title ?? feature;
  const scene = status !== "none" && id && SCENES[id];
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stamp = id === "split-view" || id === "peek" || id === "picture-in-picture" ? stamps[id] : stamps.chapel;
  const illustrated = Boolean(clip || scene);
  const anchor = section
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replaceAll(" ", "-");

  function start() {
    void video.current?.play().catch(() => setPlaying(false));
  }

  return (
    <article {...stylex.props(styles.stack)}>
      <div {...stylex.props(styles.paper)}>
        {clip ? (
          <div {...stylex.props(styles.frame)}>
            <Recording
              ref={video}
              clip={clip}
              autoPlay={play}
              aria-hidden="true"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEmptied={() => setPlaying(false)}
              {...stylex.props(styles.video, Boolean(detail?.caption) && styles.milos)}
            />
            <button
              type="button"
              aria-label={`${playing ? "Pause" : "Play"} ${title}`}
              onClick={() => (playing ? video.current?.pause() : start())}
              {...stylex.props(styles.control)}
            />
            <span aria-hidden="true" {...stylex.props(styles.play)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="60%" fill="currentColor">
                <path d={playing ? "M5 4h5v16H5zM14 4h5v16h-5z" : "M6 4v16l14-8z"} />
              </svg>
            </span>
          </div>
        ) : (
          scene && (
            <div {...stylex.props(styles.frame)}>
              <Fit w={800} h={500}>
                {scene}
              </Fit>
            </div>
          )
        )}
        <div {...stylex.props(styles.caption)}>
          <div {...stylex.props(styles.copy)}>
            {!illustrated && (
              <span {...stylex.props(styles.kicker)}>
                {category(section)} · {statuses[status]}
              </span>
            )}
            <h3 {...stylex.props(styles.title, !illustrated && styles.long)}>{title}</h3>
            {detail?.text && status !== "none" && <p {...stylex.props(styles.text)}>{detail.text}</p>}
          </div>
          <div aria-hidden="true" {...stylex.props(styles.shadow)}>
            <div {...stylex.props(styles.stamp, stamp)} />
          </div>
        </div>
        {(!illustrated || note || status !== "ok") && (
          <div {...stylex.props(styles.details)}>
            {title !== feature && <p {...stylex.props(styles.description)}>{feature}</p>}
            <p {...stylex.props(styles.description)}>
              {note ||
                (status === "none"
                  ? "The inventory lists no confirmed implementation in Ody."
                  : "Verified in Ody on the live Chromium engine.")}
            </p>
            <a href={`${INVENTORY}#${anchor}`} {...stylex.props(styles.link)}>
              See the inventory for this category ↗
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export function PreviewDialog({ entry, onClose }: { entry: Entry; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={entry.detail?.title ?? entry.feature}
      closedby="any"
      onClose={onClose}
      {...stylex.props(styles.dialog)}
    >
      <form method="dialog">
        <button type="submit" aria-label="Close preview" {...stylex.props(styles.close)}>
          ×
        </button>
      </form>
      <Postcard entry={entry} play />
    </dialog>
  );
}
