import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

const tablet = "@media (min-width: 781px) and (max-width: 1030px) and (orientation: landscape)";

export const styles = stylex.create({
  film: {
    display: "flex",
    flexDirection: "column",
    alignItems: { default: "stretch", [media.stacked]: "center" },
    position: "relative",
    width: "100%",
    maxWidth: { default: null, [media.stacked]: 570 },
    marginInline: "auto",
  },
  video: {
    order: { default: 0, [media.stacked]: 1 },
    display: "block",
    width: "100%",
    aspectRatio: "972 / 750",
    borderRadius: { default: "clamp(7px, 0.77vw, 17px)", [media.stacked]: 10 },
    boxShadow: "0 5px 9px #00234210, 0 18px 25px -7px #07377726",
    backgroundColor: "#3986c4",
  },
  byline: {
    display: "flex",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    "::before": {
      content: { default: null, [media.stacked]: '""' },
      width: 44,
    },
    marginTop: { default: "clamp(18px, 2.18vw, 46px)", [tablet]: "1.42vw", [media.stacked]: 0 },
  },
  title: {
    margin: 0,
    fontFamily: font.display,
    fontSize: {
      default: "clamp(27px, 3.46vw, 78px)",
      [tablet]: "3.13vw",
      [media.stacked]: "clamp(34px, 11.7vw, 68px)",
    },
    fontWeight: 400,
    lineHeight: 0.99,
    letterSpacing: "-0.044em",
    WebkitTextStrokeWidth: "0.008em",
  },
  emphasis: {
    color: "#0956a5",
  },
  description: {
    margin: { default: "0.72em 0 0", [tablet]: "0.35em 0 0", [media.stacked]: "16px auto 26px" },
    maxWidth: "20.45em",
    textAlign: { default: "left", [media.stacked]: "center" },
    textWrap: "balance",
    fontSize: {
      default: "clamp(16px, 1.32vw, 25px)",
      [tablet]: "clamp(14px, 1.67vw, 17px)",
      [media.stacked]: "clamp(16px, 4.36vw, 20px)",
    },
    lineHeight: 1.45,
    letterSpacing: "-0.022em",
  },
  control: {
    display: "grid",
    placeItems: "center",
    color: "#0956a5",
    flexShrink: 0,
    width: { default: "clamp(44px, 3.3vw, 64px)", [media.stacked]: 44 },
    aspectRatio: "1",
    marginRight: { default: -4, [media.stacked]: 0 },
    borderWidth: 0,
    padding: 0,
    borderRadius: "50%",
    backgroundColor: { default: "transparent", ":hover": "#007bc514" },
    cursor: "pointer",
    outlineColor: "#0956a5",
    transition: { default: "opacity 180ms", [media.calm]: "none" },
    "::after": {
      content: '""',
      position: "absolute",
      inset: 0,
    },
  },
  idle: {
    "@media (hover: hover) and (prefers-reduced-motion: no-preference)": {
      opacity: { default: 0, ":hover": 1, ":focus-visible": 1 },
    },
  },
  icon: {
    width: "80%",
  },
  progress: {
    transition: { default: "stroke-dashoffset 250ms linear", [media.calm]: "none" },
  },
});
