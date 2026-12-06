import * as stylex from "@stylexjs/stylex";
import { color, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  grid: {
    display: "grid",
    gridTemplateColumns: { default: "1fr 1fr", [media.narrow]: "1fr" },
    borderWidth: "1px 0 0 1px",
    borderStyle: "solid",
    borderColor: color.rule,
  },
});
