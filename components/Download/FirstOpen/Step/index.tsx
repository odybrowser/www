import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { styles } from "./styles";

export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li {...stylex.props(styles.step)}>
      <b {...stylex.props(styles.title)}>{title}</b>
      <span {...stylex.props(styles.text)}>{children}</span>
    </li>
  );
}
