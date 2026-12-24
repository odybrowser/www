import * as stylex from "@stylexjs/stylex";
import { color, font, space } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  footer: {
    display: "grid",
    gridTemplateColumns: { default: "1.4fr 1fr 1fr 1fr", "@media (max-width: 700px)": "1fr 1fr" },
    gap: 30,
    padding: `46px ${space.gutter} 0`,
    font: `13px / 1.9 ${font.mono}`,
    color: color.ink2,
  },
  appearance: {
    gridColumn: "1 / -1",
    justifySelf: { default: "end", "@media (max-width: 700px)": "center" },
  },
  logo: {
    display: "block",
    font: `400 30px / 1 ${font.serif}`,
    color: color.ink,
    marginBottom: 18,
  },
  heading: {
    display: "block",
    color: color.ink,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontSize: 11,
    marginBottom: 6,
  },
  link: {
    display: "block",
    color: { default: null, ":hover": color.ink },
  },
});
