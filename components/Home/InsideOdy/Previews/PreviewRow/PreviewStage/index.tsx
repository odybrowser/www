import * as stylex from "@stylexjs/stylex";
import { Fit } from "@/components/Fit";
import type { ClipAsset } from "@/lib/clips";
import { Clip } from "./Clip";
import { Scene } from "./Scene";
import { styles } from "./styles";

type PreviewStageProps = {
  id: string;
  name: string;
  flip: boolean;
  clip: ClipAsset | null;
  on: boolean;
  done: boolean;
  onHover: () => void;
  onToggle: () => void;
};

/** The recording or drawing, with a button over it that plays or stops it. */
export function PreviewStage({ id, name, flip, clip, on, done, onHover, onToggle }: PreviewStageProps) {
  return (
    <div
      {...stylex.props(styles.stage, id === "peek" && styles.cool, flip && styles.second)}
      onPointerEnter={(event) => event.pointerType === "mouse" && onHover()}
    >
      <div aria-hidden="true">
        {clip ? (
          <Clip clip={clip} playing={on} />
        ) : (
          <Fit w={800} h={420}>
            <Scene id={id} done={done} playing={on} />
          </Fit>
        )}
      </div>
      <button
        type="button"
        {...stylex.props(styles.cover)}
        tabIndex={-1}
        aria-label={`Play or stop the ${name} preview`}
        onClick={onToggle}
      />
    </div>
  );
}
