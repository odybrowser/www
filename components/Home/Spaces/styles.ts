import * as stylex from "@stylexjs/stylex";
import { color, font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  section: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    backgroundImage:
      "linear-gradient(light-dark(#fefbf4, #061c39), light-dark(#fff8f0, #081f40) 48%, light-dark(#fffcf6, #061c39))",
    color: color.navy,
    paddingBottom: "max(64px, 6vw)",
  },
  browser: {
    width: { default: "68vw", [media.portrait]: "min(90vw, 658px)" },
    position: "relative",
    marginTop: { default: "calc(-0.6 * var(--hero-height))", [media.portrait]: "calc(-0.12 * var(--hero-height))" },
  },
  window: {
    display: "block",
    width: "100%",
    height: "auto",
    borderRadius: "1.05% / 1.75%",
    boxShadow: "0 6px 20px #00234212, 0 22px 44px #09367626",
  },
  showcase: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    flexDirection: { default: "row", [media.stacked]: "column" },
    justifyContent: "space-between",
    width: "100%",
    gap: { default: 0, [media.stacked]: 40 },
    padding: { default: "6.4vw 7vw 4vw 9.6vw", [media.stacked]: "60px 4% 18vw" },
    "::before": {
      content: '""',
      position: "absolute",
      pointerEvents: "none",
      bottom: 0,
      left: 0,
      width: { default: "63%", [media.stacked]: "100%" },
      aspectRatio: "1.95",
      backgroundImage: "var(--coast)",
      backgroundSize: "100% 100%",
      maskImage:
        "linear-gradient(to right,black 56%,transparent),linear-gradient(transparent 64%,black 83%,black 96%,transparent)",
      maskComposite: "intersect",
    },
  },
  copy: {
    position: "relative",
    width: { default: "29vw", [media.stacked]: "100%" },
    textAlign: { default: "left", [media.stacked]: "center" },
    paddingBottom: { default: "4vw", [media.stacked]: 0 },
  },
  title: {
    fontFamily: font.display,
    fontSize: { default: "5.95vw", [media.stacked]: "clamp(46px, 13vw, 76px)" },
    fontWeight: 400,
    lineHeight: 1.02,
    letterSpacing: "-0.04em",
    WebkitTextStrokeWidth: "0.008em",
    margin: 0,
  },
  emphasis: { color: color.blue },
  text: {
    fontSize: { default: "clamp(16px, 1.62vw, 28px)", [media.stacked]: 17 },
    lineHeight: 1.42,
    margin: { default: "1.2em 0 0", [media.stacked]: "1em auto 0" },
    letterSpacing: "-0.022em",
    maxWidth: { default: "16.7em", [media.stacked]: "21em" },
    textWrap: "pretty",
  },
});
