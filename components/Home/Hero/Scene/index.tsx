import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";

export function Scene() {
  return <div aria-hidden="true" {...stylex.props(styles.scene)} />;
}
