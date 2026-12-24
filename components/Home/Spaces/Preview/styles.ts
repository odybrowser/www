import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  browser: {
    width: { default: "68vw", [media.portrait]: "min(90vw, 658px)" },
    position: "relative",
    marginTop: { default: "calc(-0.6 * var(--hero-height))", [media.portrait]: "calc(-0.12 * var(--hero-height))" },
    borderRadius: { default: "1.7% / 2.8%", [media.portrait]: "2.6% / 3%" },
    boxShadow: "0 6px 20px #00234212, 0 22px 44px #09367626",
    overflow: "hidden",
  },
  window: {
    display: "block",
    width: "100%",
    height: "auto",
  },
  film: {
    position: "absolute",
    inset: 0,
    margin: 0,
  },
  video: {
    display: "block",
    width: "100%",
    height: "100%",
  },
  control: {
    position: "absolute",
    inset: 0,
    display: "grid",
    placeItems: "end",
    padding: 12,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: "white",
    cursor: "pointer",
    outlineOffset: -4,
    opacity: { default: 0, ":hover": 1, ":focus-visible": 1 },
    transition: "opacity 150ms",
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    backgroundColor: "#051f40cc",
  },
});
