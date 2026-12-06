import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  little: {
    position: "absolute",
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
    boxShadow: "0 30px 60px -20px rgba(20, 10, 40, 0.55), 0 0 0 1px rgba(0, 0, 0, 0.1)",
    transition: { default: "opacity 0.5s, transform 0.6s cubic-bezier(0.2, 0.9, 0.3, 1)", [media.calm]: "none" },
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
    transform: "translateX(60px)",
  },
  top: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "9px 12px",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
    font: `12px ${font.sans}`,
    color: "#666",
  },
  open: {
    marginLeft: "auto",
    font: `600 11px ${font.sans}`,
    color: "#333",
    backgroundColor: "#f1f0f4",
    padding: "6px 9px",
    borderRadius: 7,
  },
});
