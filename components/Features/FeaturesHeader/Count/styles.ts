import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  count: {
    display: "block",
    font: `400 48px / 1 ${font.serif}`,
    letterSpacing: "-0.03em",
  },
  label: {
    font: `13px ${font.sans}`,
    color: color.ink2,
  },
});
