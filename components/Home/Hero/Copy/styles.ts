import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

const tall = "@media (min-height: 711px) and (max-aspect-ratio: 1/2)";
const short = "@media (orientation: landscape) and (min-width: 561px) and (max-height: 530px)";

export const styles = stylex.create({
  copy: {
    display: "grid",
    height: "100%",
    gridTemplateRows: {
      default: "22.6% auto auto 1fr",
      [short]: "24.5% auto auto 1fr",
      [media.portrait]: "24% auto auto 1fr",
      [tall]: "26% auto auto 1fr",
    },
    justifyItems: "center",
    alignItems: "start",
    textAlign: "center",
  },
  title: {
    gridRow: 2,
    margin: { default: "-0.5em 0 0", [media.portrait]: "-0.5em 0 1svh", [tall]: "-0.9em 0 0.18em" },
    paddingRight: "0.04em",
    fontFamily: font.display,
    fontSize: {
      default: "min(12vw, 18.72svh)",
      [short]: "16.4svh",
      [media.portrait]: "min(19.1vw, 13.8svh)",
      [tall]: "20vw",
    },
    fontWeight: 400,
    lineHeight: { default: 0.96, [tall]: 0.84 },
    letterSpacing: "-0.023em",
    wordSpacing: "-0.028em",
    WebkitTextStrokeWidth: "0.015em",
    color: "light-dark(#00193f, #fff9ed)",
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
    color: "light-dark(#09274b, #e6f2ff)",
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
  actions: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    gridRow: 4,
    position: { default: "absolute", [media.portrait]: "static" },
    top: "4.2%",
    right: "4.9%",
    marginTop: { default: 0, [media.portrait]: "clamp(16px, 2.4svh, 30px)" },
  },
  appearance: {
    display: { default: "grid", [media.portrait]: "none", "@media (max-width: 860px)": "none" },
    placeItems: "center",
    width: 44,
    height: 44,
    padding: 0,
    cursor: "pointer",
    borderRadius: "50%",
    borderWidth: 0,
    backgroundColor: { default: "transparent", ":hover": "light-dark(#051f4012, #ffffff21)" },
    color: "inherit",
  },
  sun: { stroke: "light-dark(currentColor, transparent)" },
  moon: { stroke: "light-dark(transparent, currentColor)" },
  action: {
    gap: 10,
    padding: { default: "0 1.33em", "@media (max-width: 355px)": "0 0.85em" },
    minHeight: "3.03em",
    fontSize: {
      default: "clamp(15px, 1.17vw, 22px)",
      [media.portrait]: "clamp(15px, 4vw, 19px)",
      [media.landscapePhone]: "clamp(12px, 2.1vw, 15px)",
    },
    fontWeight: 570,
    letterSpacing: "-0.025em",
    color: "light-dark(#fff, #061939)",
    backgroundColor: { default: "light-dark(#051f40, #ffebc4)", ":hover": "light-dark(#123965, #fff6e4)" },
    boxShadow: "0 2px 5px #00203c12",
  },
});
