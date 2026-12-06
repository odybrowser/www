import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  command: {
    display: "block",
    font: `14px / 1.3 ${font.mono}`,
    backgroundColor: color.paper2,
    padding: "12px 14px",
    borderRadius: 8,
    marginTop: 8,
    overflowX: "auto",
    whiteSpace: "nowrap",
  },
  prompt: {
    textDecoration: "none",
    opacity: 0.45,
  },
});
