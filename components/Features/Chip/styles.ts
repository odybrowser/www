import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    font: `500 12px / 1 ${font.sans}`,
    padding: "6px 9px",
    borderRadius: 999,
    whiteSpace: "nowrap",
  },
  small: {
    fontSize: 11,
    padding: "4px 7px",
  },
});

export const status = stylex.create({
  ok: {
    backgroundColor: "#e3f1e8",
    color: "#1f6040",
  },
  part: {
    backgroundColor: "#f8ecd6",
    color: "#855a14",
  },
  none: {
    backgroundColor: color.paper2,
    color: color.ink2,
  },
});
