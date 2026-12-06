import * as stylex from "@stylexjs/stylex";
import { font, home, media } from "@/styles/tokens.stylex";

const u = home.u;

export const styles = stylex.create({
  copy: {
    padding: { default: `calc(7.3 * ${u}) 0 calc(5 * ${u}) ${home.edge}`, [media.phone]: `28px ${home.edge} 0` },
  },
  title: {
    fontFamily: font.serif,
    fontWeight: 400,
    fontSize: { default: `calc(6.7 * ${u})`, [media.phone]: "clamp(44px, 13vw, 76px)" },
    lineHeight: 0.96,
    letterSpacing: "-0.045em",
    margin: 0,
  },
  text: {
    fontFamily: font.sans,
    fontSize: { default: `max(15px, calc(1.4 * ${u}))`, [media.phone]: 17 },
    lineHeight: 1.42,
    maxWidth: "33ch",
    margin: { default: `calc(1.4 * ${u}) 0 0`, [media.phone]: "16px 0 0" },
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: `max(8px, calc(0.65 * ${u}))`,
    marginTop: `max(18px, calc(1.85 * ${u}))`,
  },
  action: {
    fontSize: `max(15px, calc(1.22 * ${u}))`,
    padding: "0.9em 1.2em",
  },
});
