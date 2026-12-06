import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  pip: {
    position: "absolute",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 30px 60px -20px rgba(20, 10, 40, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.1)",
    color: "#fff",
    transition: { default: "opacity 0.5s, transform 0.6s cubic-bezier(0.2, 0.9, 0.3, 1)", [media.calm]: "none" },
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
    transform: "scale(0.6)",
  },
  live: {
    position: "absolute",
    top: 10,
    left: 10,
    font: `700 10px ${font.sans}`,
    backgroundColor: "#e11d48",
    padding: "3px 6px",
    borderRadius: 4,
    letterSpacing: "0.04em",
  },
  meta: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 10,
    font: `600 11px ${font.sans}`,
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.5)",
  },
  progress: {
    display: "block",
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255, 255, 255, 0.35)",
    marginTop: 7,
    position: "relative",
    "::before": {
      content: '""',
      position: "absolute",
      inset: "0 68% 0 0",
      backgroundColor: "#fff",
      borderRadius: 2,
    },
  },
});
