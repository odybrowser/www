import * as stylex from "@stylexjs/stylex";
import { font, home } from "@/styles/tokens.stylex";

const u = home.u;

export const styles = stylex.create({
  heading: {
    font: `400 max(38px, calc(3.9 * ${u})) / 1 ${font.serif}`,
    letterSpacing: "-0.04em",
    margin: 0,
    padding: `max(40px, calc(2.6 * ${u})) ${home.edge} calc(1 * ${u})`,
  },
  more: {
    display: "block",
    width: "max-content",
    margin: `max(28px, calc(2.8 * ${u})) auto 0`,
    font: `630 max(16px, calc(1.35 * ${u})) / 1.3 ${font.sans}`,
    textDecoration: { default: null, ":hover": "underline" },
    textUnderlineOffset: 4,
  },
});
