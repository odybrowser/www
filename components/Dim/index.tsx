import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";

export function Dim({ hidden }: { hidden?: boolean }) {
  return <div {...stylex.props(styles.dim, hidden && styles.hidden)} />;
}
