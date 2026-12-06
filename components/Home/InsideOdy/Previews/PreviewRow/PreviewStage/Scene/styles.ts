import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  window: {
    boxShadow: "0 22px 50px -28px rgba(64, 36, 73, 0.4), 0 0 0 1px rgba(64, 36, 73, 0.14)",
  },
  shot: (left: number, top: number, transform: string) => ({
    position: "absolute",
    left,
    top,
    width: 820,
    height: 560,
    transformOrigin: "0 0",
    transform,
  }),
  take: {
    position: "absolute",
    inset: 0,
    transition: { default: "opacity 0.3s", [media.calm]: "none" },
  },
  // One Space leaving as the next arrives: the window's colour blends while the sidebar slides.
  swipe: {
    position: "absolute",
    inset: 0,
    transition: { default: "opacity 0.7s", [media.calm]: "none" },
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
  },
  away: {
    opacity: 0,
  },
});
