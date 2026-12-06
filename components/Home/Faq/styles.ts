import * as stylex from "@stylexjs/stylex";
import { color } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  center: {
    textAlign: "center",
  },
  faq: {
    maxWidth: 820,
    margin: "34px auto 0",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.ink,
  },
});
