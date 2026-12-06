import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  layer: {
    display: "grid",
    gridTemplateColumns: "110px 1fr",
    gap: 16,
    alignItems: "center",
    padding: "16px 18px",
    borderRadius: 12,
    backgroundColor: "#fff",
    boxShadow: `0 0 0 1px ${color.rule}`,
  },
  dark: {
    backgroundColor: color.ink,
    boxShadow: "none",
  },
  name: {
    font: `400 24px ${font.serif}`,
  },
  nameDark: {
    color: "#fff",
  },
  text: {
    font: `14px / 1.4 ${font.sans}`,
    color: color.ink2,
  },
  textDark: {
    color: "rgba(255, 255, 255, 0.7)",
  },
});
