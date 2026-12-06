import * as stylex from "@stylexjs/stylex";
import { Dim } from "@/components/Dim";
import { Bakery } from "@/components/Sites";
import { styles } from "./styles";

export function Peek({ hidden }: { hidden: boolean }) {
  return (
    <>
      <Dim hidden={hidden} />
      <div {...stylex.props(styles.peek, hidden && styles.hidden)}>
        <div {...stylex.props(styles.bar)}>
          <i {...stylex.props(styles.button)}>⤢</i>
          <i {...stylex.props(styles.button)}>✕</i>
        </div>
        <Bakery />
      </div>
    </>
  );
}
