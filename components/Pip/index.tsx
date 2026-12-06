import * as stylex from "@stylexjs/stylex";
import { Stage } from "@/components/Sites";
import { styles } from "./styles";

export function Pip({ hidden, style }: { hidden?: boolean; style: stylex.StyleXStyles }) {
  return (
    <div {...stylex.props(styles.pip, hidden && styles.hidden, style)}>
      <Stage />
      <span {...stylex.props(styles.live)}>LIVE</span>
      <div {...stylex.props(styles.meta)}>
        Fado live, tonight
        <i {...stylex.props(styles.progress)} />
      </div>
    </div>
  );
}
