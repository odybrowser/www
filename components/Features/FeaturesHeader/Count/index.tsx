import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";

export function Count({ label, children }: { label: string; children: number }) {
  return (
    <div>
      <b {...stylex.props(styles.count)}>{children}</b>
      <span {...stylex.props(styles.label)}>{label}</span>
    </div>
  );
}
