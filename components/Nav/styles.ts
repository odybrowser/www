import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(18px, 2.3vw, 33px)",
    padding: "20px clamp(16px, 3.3vw, 40px)",
    font: `560 16px / 1 ${font.sans}`,
  },
  logo: {
    font: `400 36px / 1 ${font.serif}`,
    marginRight: "auto",
    display: "flex",
    alignItems: "center",
    gap: 9,
  },
  item: {
    padding: "6px 0",
    boxShadow: { default: null, ":hover": `inset 0 -1.5px 0 ${color.ink}` },
  },
  itemOn: {
    boxShadow: `inset 0 -1.5px 0 ${color.ink}`,
  },
});
