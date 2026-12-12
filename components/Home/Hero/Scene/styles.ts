import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  scene: {
    display: "block",
    marginInline: "auto",
    marginTop: { default: 18, [media.tablet]: 32, [media.compact]: "clamp(22px, 6.5svh, 56px)" },
    width: { default: "min(86%, 1170px, 123svh)", [media.tablet]: "92%", [media.compact]: "min(94%, 510px)" },
    borderRadius: "1.5% / 2.8%",
    boxShadow: {
      default: "0 1px 2px #05264328, 0 9px 18px -5px #1122411c, 0 31px 54px -17px #0d406e48",
      [media.compact]: "0 2px 4px #0b2a4919, 0 22px 52px -13px #0d406e59",
    },
  },
  window: {
    display: "block",
    width: "100%",
    height: "auto",
  },
});
