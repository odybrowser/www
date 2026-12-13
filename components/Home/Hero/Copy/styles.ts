import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

const tall = "@media (orientation: portrait) and (min-height: 711px) and (max-aspect-ratio: 73/100)";
const short = "@media (orientation: landscape) and (min-width: 561px) and (max-height: 530px)";

export const styles = stylex.create({
  copy: {
    display: "grid",
    height: "100%",
    gridTemplateRows: {
      default: "22.6% auto auto 1fr",
      [short]: "24.5% auto auto 1fr",
      [media.portrait]: "20.8% auto auto 1fr",
      [tall]: "22.1% auto auto 1fr",
    },
    justifyItems: "center",
    alignItems: "start",
    textAlign: "center",
  },
  title: {
    gridRow: 2,
    margin: { default: "-0.5em 0 0", [media.portrait]: "-0.5em 0 1svh", [tall]: "-0.9em 0 0.25em" },
    paddingRight: "0.04em",
    fontFamily: font.display,
    fontSize: {
      default: "min(12vw, 18.72svh)",
      [short]: "16.4svh",
      [media.portrait]: "min(19.1vw, 13.8svh)",
      [tall]: "min(21.45vw, 11.23svh)",
    },
    fontWeight: 400,
    lineHeight: { default: 0.96, [tall]: 0.84 },
    letterSpacing: "-0.023em",
    wordSpacing: "-0.028em",
    WebkitTextStrokeWidth: "0.015em",
    color: "#00193f",
    whiteSpace: "nowrap",
  },
  web: {
    display: { default: "inline", [tall]: "block" },
    letterSpacing: "-0.022em",
    fontSize: { default: "1.045em", [tall]: "1.14em" },
  },
  description: {
    gridRow: 3,
    margin: 0,
    maxWidth: { default: "min(60vw, 28em)", [media.portrait]: "min(90vw, 21em)" },
    color: "#09274b",
    fontSize: {
      default: "clamp(16px, min(1.83vw, 2.9svh), 32px)",
      [short]: "clamp(13px, 3.05svh, 16px)",
      [media.portrait]: "clamp(16px, min(4.59vw, 2.32svh), 26px)",
    },
    fontWeight: 450,
    letterSpacing: "-0.027em",
    lineHeight: { default: 1.26, [short]: 1.15, [media.portrait]: 1.3 },
    textWrap: "balance",
  },
  product: {
    fontWeight: 650,
  },
  action: {
    gridRow: 4,
    position: { default: "absolute", [media.portrait]: "static" },
    top: "4.2%",
    right: "4.9%",
    marginTop: { default: 0, [media.portrait]: "clamp(16px, 2.95svh, 34px)" },
    gap: 10,
    padding: "0 1.33em",
    minHeight: "3.03em",
    fontSize: {
      default: "clamp(15px, 1.17vw, 22px)",
      [media.portrait]: "clamp(15px, 4vw, 19px)",
      [media.landscapePhone]: "clamp(12px, 2.1vw, 15px)",
    },
    fontWeight: 570,
    letterSpacing: "-0.025em",
    backgroundColor: { default: "#051f40", ":hover": "#123965" },
    boxShadow: "0 2px 5px #00203c12",
  },
});
