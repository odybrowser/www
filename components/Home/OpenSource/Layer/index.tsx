import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { styles } from "./styles";

export function Layer({ name, dark, children }: { name: string; dark?: boolean; children: ReactNode }) {
  return (
    <div {...stylex.props(styles.layer, dark && styles.dark)}>
      <b {...stylex.props(styles.name, dark && styles.nameDark)}>{name}</b>
      <span {...stylex.props(styles.text, dark && styles.textDark)}>{children}</span>
    </div>
  );
}
