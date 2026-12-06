import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: 9,
    padding: "6px 10px 4px 12px",
    minWidth: 0,
  },
  slides: {
    transition: { default: "transform 0.7s cubic-bezier(0.3, 0.7, 0.2, 1)", [media.calm]: "none" },
  },
  left: {
    transform: "translateX(-70px)",
  },
  right: {
    transform: "translateX(70px)",
  },
  url: {
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    borderRadius: 9,
    padding: "9px 11px",
    color: "rgba(20, 18, 30, 0.6)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
});

/** A column of tab rows. */
export const tabs = stylex.create({
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
  },
});
