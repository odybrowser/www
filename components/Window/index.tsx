import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { SPACES } from "@/lib/spaces";
import { Peek } from "./Peek";
import { Sidebar, type SidebarProps } from "./Sidebar";
import { styles } from "./styles";

type WinProps = SidebarProps & {
  /** `bare` hides the sidebar; `solo` shows only the sidebar. */
  kind?: "bare" | "solo";
  /** The page; the Space's own page when left out. */
  children?: ReactNode;
  /** A second page beside the first, as a Split View. */
  split?: ReactNode;
  peek?: "hidden" | "shown";
  /** Something laid over the whole window. */
  over?: ReactNode;
  style?: stylex.StyleXStyles;
};

/** The drawn Ody window. */
export function Win({ kind, children, split, peek, over, style, ...sidebar }: WinProps) {
  const s = SPACES[sidebar.si];
  return (
    <div
      {...stylex.props(
        styles.win,
        kind === "bare" && styles.bare,
        kind === "solo" && styles.solo,
        styles.fill(s.grad),
        style,
      )}
    >
      {kind !== "bare" && <Sidebar {...sidebar} />}
      {kind !== "solo" && (
        <div {...stylex.props(styles.pages)}>
          <div {...stylex.props(styles.page)}>
            {children ?? s.page}
            {peek && <Peek hidden={peek === "hidden"} />}
          </div>
          {split && <div {...stylex.props(styles.page)}>{split}</div>}
        </div>
      )}
      {over}
    </div>
  );
}
