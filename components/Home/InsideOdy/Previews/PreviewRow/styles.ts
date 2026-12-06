import * as stylex from "@stylexjs/stylex";
import { font, home, media } from "@/styles/tokens.stylex";

const u = home.u;

export const styles = stylex.create({
  story: {
    display: { default: "grid", [media.phone]: "block" },
    gridTemplateColumns: "53% 47%",
    alignItems: "center",
    margin: { default: `0 max(16px, calc(6.2 * ${u}))`, [media.phone]: `0 ${home.edge}` },
    padding: { default: `calc(1.7 * ${u}) 0`, [media.phone]: "12px 0 20px" },
  },
  first: {
    gridArea: "1 / 1",
  },
  sheet: {
    padding: { default: `calc(2 * ${u}) calc(4 * ${u})`, [media.phone]: "16px 0 0" },
  },
  name: {
    display: "block",
    font: `560 max(14px, calc(1.3 * ${u})) / 1.1 ${font.sans}`,
    color: "#716b60",
    marginBottom: `max(8px, calc(1.1 * ${u}))`,
  },
  title: {
    font: `400 max(34px, calc(4.3 * ${u})) / 1 ${font.serif}`,
    letterSpacing: "-0.028em",
    margin: 0,
  },
  text: {
    font: `max(16px, calc(1.45 * ${u})) / 1.42 ${font.sans}`,
    maxWidth: "21.4em",
    margin: `max(10px, calc(1.25 * ${u})) 0 max(14px, calc(1.35 * ${u}))`,
  },
});
