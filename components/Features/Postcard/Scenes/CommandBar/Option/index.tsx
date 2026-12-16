import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { styles } from "./styles";

type OptionProps = { icon: string; glyph?: string; kind: string; on?: boolean; children: ReactNode };

export function Option({ icon, glyph, kind, on, children }: OptionProps) {
  return (
    <div {...stylex.props(styles.option, on && styles.on)}>
      <Icon color={icon}>{glyph}</Icon>
      {children}
      <small {...stylex.props(styles.kind)}>{kind}</small>
    </div>
  );
}
