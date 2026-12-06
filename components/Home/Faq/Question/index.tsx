import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { styles } from "./styles";

export function Question({ ask, open, children }: { ask: string; open?: boolean; children: ReactNode }) {
  return (
    <details {...stylex.props(styles.item, stylex.defaultMarker())} open={open}>
      <summary {...stylex.props(styles.question)}>{ask}</summary>
      <p {...stylex.props(styles.answer)}>{children}</p>
    </details>
  );
}
