import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  scene: {
    position: "absolute",
    zIndex: -1,
    insetInline: 0,
    bottom: 0,
    height: { default: "100%", [media.portrait]: "min(70%, 100vw)" },
    maskImage: { default: null, [media.portrait]: "linear-gradient(transparent, #000 27%)" },
  },
  art: {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: { default: "fill", [media.portrait]: "cover", "@media (min-aspect-ratio: 8/5)": "cover" },
    objectPosition: { default: "center", [media.portrait]: "50% 71%" },
  },
});
