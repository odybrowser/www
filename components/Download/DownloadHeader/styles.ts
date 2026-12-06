import * as stylex from "@stylexjs/stylex";
import { color, font, space } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  head: {
    textAlign: "center",
    padding: `34px ${space.gutter} 40px`,
  },
  title: {
    font: `400 clamp(56px, 8.3vw, 100px) / 0.95 ${font.serif}`,
    letterSpacing: "-0.045em",
    margin: "16px 0 0",
  },
  text: {
    font: `clamp(17px, 1.7vw, 20px) / 1.5 ${font.sans}`,
    color: color.ink2,
    margin: "20px auto 26px",
    maxWidth: 620,
  },
  actions: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 12,
  },
  actionsUnderTitle: {
    marginTop: 40,
  },
  meta: {
    font: `14px / 1.5 ${font.sans}`,
    color: color.ink2,
    margin: "18px auto 0",
    maxWidth: 620,
  },
  metaLink: {
    fontSize: 14,
    color: color.ink,
  },
});
