import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";

export function Lights({ small }: { small?: boolean }) {
  return (
    <span {...stylex.props(styles.lights)}>
      {[styles.red, styles.amber, styles.green].map((colour, i) => (
        <i key={i} {...stylex.props(styles.light, small && styles.small, colour)} />
      ))}
    </span>
  );
}
