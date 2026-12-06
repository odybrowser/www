import * as stylex from "@stylexjs/stylex";
import { font, space } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  head: {
    padding: `50px ${space.gutter} 30px`,
    display: "grid",
    gridTemplateColumns: { default: "1fr auto", "@media (max-width: 900px)": "1fr" },
    gap: "24px 40px",
    alignItems: "end",
  },
  title: {
    font: `400 clamp(46px, 6.7vw, 80px) / 0.98 ${font.serif}`,
    letterSpacing: "-0.04em",
    margin: "14px 0",
  },
  counts: {
    display: "flex",
    gap: 28,
  },
});
