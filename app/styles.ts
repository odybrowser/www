import * as stylex from "@stylexjs/stylex";
import { color, font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  html: {
    scrollBehavior: { default: "smooth", [media.calm]: "auto" },
    WebkitTextSizeAdjust: "100%",
  },
  body: {
    margin: 0,
    backgroundColor: color.paper,
    color: color.ink,
    fontFamily: font.sans,
    WebkitFontSmoothing: "antialiased",
  },
});
