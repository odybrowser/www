import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  step: {
    counterIncrement: "step",
    padding: "22px 20px",
    borderRadius: 14,
    backgroundColor: "#fff",
    boxShadow: `0 0 0 1px ${color.rule}`,
    "::before": {
      content: "counter(step)",
      display: "block",
      font: `italic 400 40px / 1 ${font.serif}`,
      color: color.ink2,
      marginBottom: 14,
    },
  },
  title: {
    display: "block",
    font: `400 21px / 1.2 ${font.serif}`,
    letterSpacing: "-0.01em",
    marginBottom: 6,
  },
  text: {
    font: `15px / 1.5 ${font.sans}`,
    color: color.ink2,
  },
});
