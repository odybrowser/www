import * as stylex from "@stylexjs/stylex";
import { font, home, media } from "@/styles/tokens.stylex";

const u = home.u;

export const styles = stylex.create({
  scene: {
    marginTop: { default: `calc(3.7 * ${u})`, [media.phone]: 36 },
    marginInline: { default: null, [media.phone]: home.edge },
  },
  window: {
    boxShadow: "0 22px 66px -32px rgba(64, 36, 73, 0.47), 0 0 0 1px rgba(64, 36, 73, 0.14)",
  },
  tag: (left: number, top: number) => ({
    position: "absolute",
    left,
    top,
    borderRadius: 30,
    backgroundColor: "#211e28",
    color: "#fff",
    padding: "7px 12px",
    boxShadow: "0 3px 9px rgba(22, 17, 27, 0.15)",
    font: `600 13px / 1.15 ${font.sans}`,
  }),
});
