import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { styles } from "./styles";

export function Message({ from, tint, children }: { from: string; tint: string; children: ReactNode }) {
  return (
    <div {...stylex.props(styles.message)}>
      <Icon color={tint} size="avatar">
        {from[0]}
      </Icon>
      <div>
        <b {...stylex.props(styles.sender)}>{from}</b>
        {children}
      </div>
    </div>
  );
}
