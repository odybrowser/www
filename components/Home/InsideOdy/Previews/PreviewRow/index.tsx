import * as stylex from "@stylexjs/stylex";
import type { ClipAsset } from "@/lib/clips";
import type { PREVIEWS } from "@/lib/features";
import { PlayButton } from "./PlayButton";
import { PreviewStage } from "./PreviewStage";
import { styles } from "./styles";

type PreviewRowProps = {
  preview: (typeof PREVIEWS)[number];
  /** Puts the drawing on the right. */
  flip: boolean;
  clip: ClipAsset | null;
  on: boolean;
  done: boolean;
  onHover: () => void;
  onLeave: () => void;
  onToggle: () => void;
};

export function PreviewRow({ preview, flip, clip, on, done, onHover, onLeave, onToggle }: PreviewRowProps) {
  const { id, name, title, text } = preview;
  return (
    <article {...stylex.props(styles.story)} onPointerLeave={onLeave}>
      <PreviewStage
        id={id}
        name={name}
        flip={flip}
        clip={clip}
        on={on}
        done={done}
        onHover={onHover}
        onToggle={onToggle}
      />
      <div {...stylex.props(styles.sheet, flip && styles.first)}>
        <span {...stylex.props(styles.name)}>{name}</span>
        <h3 {...stylex.props(styles.title)}>
          {title[0]}
          <br />
          {title[1]}
        </h3>
        <p {...stylex.props(styles.text)}>{text}</p>
        <PlayButton on={on} onClick={onToggle} />
      </div>
    </article>
  );
}
