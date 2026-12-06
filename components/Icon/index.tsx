import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { styles } from "./styles";

/** A site's icon: a coloured square with a letter. `tile` and `avatar` are the larger sizes. */
export function Icon({ color, size, children }: { color: string; size?: "tile" | "avatar"; children?: ReactNode }) {
  return (
    <span
      {...stylex.props(
        styles.icon,
        size === "tile" && styles.tile,
        size === "avatar" && styles.avatar,
        styles.tint(color),
      )}
    >
      {children}
    </span>
  );
}
