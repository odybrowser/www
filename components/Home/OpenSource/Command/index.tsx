import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { styles } from "./styles";

export function Command({ children }: { children: ReactNode }) {
  return (
    <code {...stylex.props(styles.command)}>
      <s {...stylex.props(styles.prompt)}>$</s> {children}
    </code>
  );
}
