import * as stylex from "@stylexjs/stylex";
import { color, font, media } from "@/styles/tokens.stylex";

const WIDE = "@media (min-width: 801px)";

export const styles = stylex.create({
  card: {
    borderWidth: "0 1px 1px 0",
    borderStyle: "solid",
    borderColor: color.rule,
    padding: { default: "26px 28px 28px", [media.narrow]: "22px 18px 24px" },
    display: "flex",
    flexDirection: "column",
    backgroundColor: "rgba(255, 255, 255, 0.35)",
    scrollMarginTop: 70,
    minWidth: 0,
  },
  cardWide: {
    gridColumn: { default: null, [WIDE]: "span 2" },
    display: { default: "flex", [WIDE]: "grid" },
    gridTemplateColumns: { default: null, [WIDE]: "340px 1fr" },
    gap: { default: null, [WIDE]: 36 },
    alignItems: { default: null, [WIDE]: "center" },
  },
  head: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  title: {
    font: `400 28px / 1.12 ${font.serif}`,
    letterSpacing: "-0.015em",
    margin: "0 0 8px",
  },
  titleWide: {
    fontSize: { default: null, [WIDE]: 40 },
    letterSpacing: { default: "-0.015em", [WIDE]: "-0.025em" },
  },
  text: {
    font: `15px / 1.55 ${font.sans}`,
    color: color.ink2,
    margin: "0 0 20px",
    maxWidth: 460,
  },
  textWide: {
    fontSize: { default: null, [WIDE]: 17 },
  },
  note: {
    font: `12px / 1.5 ${font.mono}`,
    color: "#855a14",
    margin: "-10px 0 18px",
  },
  visual: {
    marginTop: "auto",
    aspectRatio: "16 / 10",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#fff",
    boxShadow: "0 24px 40px -30px rgba(40, 30, 20, 0.45), 0 0 0 1px rgba(0, 0, 0, 0.06)",
  },
  visualWide: {
    marginTop: { default: "auto", [WIDE]: 0 },
  },
});
