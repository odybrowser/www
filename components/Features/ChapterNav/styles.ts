import * as stylex from "@stylexjs/stylex";
import { color, font, space } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  jump: {
    position: "sticky",
    top: 0,
    zIndex: 3,
    display: "flex",
    gap: 6,
    padding: `14px ${space.gutter}`,
    backgroundColor: "rgba(250, 249, 246, 0.9)",
    backdropFilter: "blur(10px)",
    borderBlockWidth: 1,
    borderBlockStyle: "solid",
    borderBlockColor: color.rule,
    overflowX: "auto",
    scrollbarWidth: "none",
  },
  link: {
    font: `500 14px / 1 ${font.sans}`,
    padding: "9px 14px",
    borderRadius: 999,
    backgroundColor: { default: color.paper2, ":hover": color.ink },
    color: { default: null, ":hover": "#fff" },
    whiteSpace: "nowrap",
  },
});
