import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

const motion =
  "@media (min-width: 781px) and (min-height: 531px) and (orientation: landscape) and (prefers-reduced-motion: no-preference)";
const scroll = "@supports (animation-timeline: scroll()) and (animation-range: 0px 1px)";

// Hold the window in the center until the sailboat scrolls clear of its right edge.
const dock = stylex.keyframes({
  from: { translate: "-17.5vw", transform: "translateY(calc(-0.6 * var(--hero-height) - 7.2vw)) scale(calc(68 / 55))" },
  "20%": { translate: "-17.5vw" },
  to: { translate: "0", transform: "none" },
});

const reveal = stylex.keyframes({
  from: { opacity: "var(--focus-opacity, 0)", pointerEvents: "none", transform: "translateX(-5vw)" },
  to: { opacity: 1, pointerEvents: "auto", transform: "none" },
});

export const styles = stylex.create({
  section: {
    display: "flex",
    flexDirection: { default: "column-reverse", [motion]: { default: null, [scroll]: "row" } },
    alignItems: "center",
    justifyContent: "space-between",
    gap: { default: "clamp(56px, 7vw, 120px)", [motion]: { default: null, [scroll]: 0 } },
    padding: { default: "0 0 max(72px, 7.6vw)", [motion]: { default: null, [scroll]: "7.2vw 5vw 7.6vw 6vw" } },
    backgroundImage: "linear-gradient(#fefbf4, #fffcf6)",
    color: "#001b42",
  },
  copy: {
    "--focus-opacity": { default: null, ":focus-within": "1" },
    width: { default: "90%", [motion]: { default: null, [scroll]: "31vw" } },
    flexShrink: 0,
    textAlign: { default: "center", [motion]: { default: null, [scroll]: "left" } },
    animationName: { default: null, [motion]: { default: null, [scroll]: reveal } },
    animationRange: "calc(var(--hero-height) * 0.64) calc(var(--hero-height) * 0.9)",
  },
  title: {
    fontFamily: font.display,
    fontSize: { default: "5.9vw", [media.stacked]: "clamp(48px, 14.1vw, 82px)" },
    fontWeight: 400,
    lineHeight: 0.95,
    letterSpacing: "-0.045em",
    WebkitTextStrokeWidth: "0.008em",
    margin: 0,
  },
  emphasis: {
    color: "#0956a5",
  },
  text: {
    fontSize: { default: "clamp(16px, 1.45vw, 24px)", [media.stacked]: 17 },
    lineHeight: 1.45,
    margin: { default: "1.2em auto 0", [motion]: { default: null, [scroll]: "1.2em 0 0" } },
    letterSpacing: "-0.022em",
    maxWidth: "20.4em",
    textWrap: "pretty",
  },
  link: {
    display: "inline-flex",
    alignItems: "center",
    fontSize: "clamp(16px, 1.28vw, 21px)",
    gap: 8,
    fontWeight: 600,
    letterSpacing: "-0.025em",
    marginTop: "1.4em",
    textDecoration: { default: null, ":hover": "underline" },
    textUnderlineOffset: 4,
  },
  browser: {
    width: { default: "68vw", [media.portrait]: "min(90vw, 658px)", [motion]: { default: null, [scroll]: "55vw" } },
    flexShrink: 0,
    position: "relative",
    marginTop: {
      default: "calc(-0.6 * var(--hero-height))",
      [media.portrait]: "calc(-0.12 * var(--hero-height))",
      [motion]: { default: null, [scroll]: 0 },
    },
    transformOrigin: "top center",
    animationName: { default: null, [motion]: { default: null, [scroll]: dock } },
    animationRange: "0px calc(var(--hero-height) * 0.9)",
  },
  transition: {
    animationTimeline: "scroll()",
    animationTimingFunction: "linear",
    animationFillMode: "both",
  },
  window: {
    display: "block",
    width: "100%",
    height: "auto",
    borderRadius: "1.05% / 1.75%",
    boxShadow: "0 6px 20px #00234212, 0 22px 44px #09367626",
  },
});
