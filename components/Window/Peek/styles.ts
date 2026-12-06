import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  peek: {
    position: "absolute",
    inset: "30px 46px 0",
    backgroundColor: "#fff",
    borderRadius: "12px 12px 0 0",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.35)",
    overflow: "hidden",
    transition: { default: "opacity 0.4s, transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.1)", [media.calm]: "none" },
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
    transform: "scale(0.94) translateY(20px)",
  },
  bar: {
    display: "flex",
    gap: 6,
    padding: "10px 12px 0",
  },
  button: {
    fontStyle: "normal",
    width: 24,
    height: 24,
    borderRadius: 7,
    backgroundColor: "#f1f0f4",
    display: "grid",
    placeItems: "center",
    fontSize: 12,
    color: "#555",
  },
});
