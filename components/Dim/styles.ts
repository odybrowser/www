import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  dim: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(20, 18, 30, 0.3)",
    transition: { default: "opacity 0.4s", [media.calm]: "none" },
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
  },
});
