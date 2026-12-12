import * as stylex from "@stylexjs/stylex";
import { color, font, media } from "@/styles/tokens.stylex";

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
  home: {
    width: "min(90%, 1240px)",
    minHeight: { default: "clamp(78px, 10svh, 105px)", [media.compact]: 70 },
    padding: 0,
    marginInline: "auto",
    gap: "clamp(12px, 5vw - 3px, 32px)",
    fontSize: "clamp(13px, 4vw, 15px)",
    letterSpacing: "-0.022em",
  },
  homeLogo: {
    font: `690 clamp(25px, 7.2vw, 34px) / 1 ${font.sans}`,
    letterSpacing: "-0.045em",
    gap: { default: 9, [media.compact]: 6 },
  },
  homeIcon: {
    width: { default: 41, [media.compact]: 32 },
    height: "auto",
  },
  item: {
    padding: "6px 0",
    boxShadow: { default: null, ":hover": `inset 0 -1.5px 0 ${color.ink}` },
  },
  itemOn: {
    boxShadow: `inset 0 -1.5px 0 ${color.ink}`,
  },
});
