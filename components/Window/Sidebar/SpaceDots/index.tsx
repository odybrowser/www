import * as stylex from "@stylexjs/stylex";
import { SPACES } from "@/lib/spaces";
import { styles } from "./styles";

/** The switcher at the foot of the sidebar, with the current Space marked. */
export function SpaceDots({ si, style }: { si: number; style?: stylex.StyleXStyles }) {
  return (
    <div {...stylex.props(styles.spaces, style)}>
      {SPACES.map((space, i) => (
        <i key={space.name} {...stylex.props(styles.space, i === si && styles.on)}>
          {space.icon}
        </i>
      ))}
    </div>
  );
}
