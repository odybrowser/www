import * as stylex from "@stylexjs/stylex";
import { color, font, space } from "@/styles/tokens.stylex";

/** Styles more than one page uses. */
export const ui = stylex.create({
  wrap: {
    maxWidth: 1200,
    margin: "0 auto",
    paddingBottom: 64,
  },
  /** The home page's sections stop growing at the width it is drawn at. */
  column: {
    maxWidth: 1440,
    marginInline: "auto",
  },
  sec: {
    padding: `clamp(56px, 8vw, 96px) ${space.gutter} 0`,
  },
  btn: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "13px 20px",
    borderRadius: 999,
    font: `620 15px / 1 ${font.sans}`,
    backgroundColor: color.ink,
    color: "#fff",
    whiteSpace: "nowrap",
  },
  btnLight: {
    backgroundColor: "#fff",
    color: color.ink,
    boxShadow: "inset 0 0 0 1px rgba(22, 22, 29, 0.12)",
  },
  label: {
    font: `500 12px / 1 ${font.mono}`,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: color.ink2,
  },
  h2: {
    font: `400 clamp(34px, 4.7vw, 56px) / 1.02 ${font.serif}`,
    letterSpacing: "-0.03em",
    margin: "14px 0",
  },
  lede: {
    font: `18px / 1.55 ${font.sans}`,
    color: color.ink2,
    maxWidth: 620,
    margin: 0,
  },
  link: {
    font: `600 15px ${font.sans}`,
    borderBottomWidth: 1.5,
    borderBottomStyle: "solid",
    borderBottomColor: color.ink,
    whiteSpace: "nowrap",
  },
});

/** Places something on a drawing's canvas. */
export const place = stylex.create({
  at: (left: number, top: number, width: number, height: number) => ({
    position: "absolute",
    left,
    top,
    width,
    height,
  }),
});
