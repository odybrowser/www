import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  item: {
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.rule,
    padding: "18px 0",
  },
  question: {
    listStyle: "none",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    font: `400 22px / 1.3 ${font.serif}`,
    "::-webkit-details-marker": {
      display: "none",
    },
    "::after": {
      content: { default: '"+"', [stylex.when.ancestor("[open]")]: '"–"' },
      font: `300 24px ${font.sans}`,
      color: color.ink2,
    },
  },
  answer: {
    font: `16px / 1.6 ${font.sans}`,
    color: color.ink2,
    margin: "10px 0 0",
    maxWidth: 680,
  },
});
