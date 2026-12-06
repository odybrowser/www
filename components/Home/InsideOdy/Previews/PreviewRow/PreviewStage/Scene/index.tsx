import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { Pip } from "@/components/Pip";
import { Concert, Recipe } from "@/components/Sites";
import { Win } from "@/components/Window";
import { place } from "@/styles/ui";
import { styles } from "./styles";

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

export function Scene({ id, done, playing }: { id: string; done: boolean; playing: boolean }) {
  return SCENES[id](done, playing);
}
