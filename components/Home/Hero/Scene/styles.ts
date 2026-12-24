import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  scene: {
    position: "absolute",
    zIndex: -2,
    insetInline: 0,
    bottom: 0,
    height: { default: "100%", [media.portrait]: "min(70%, 100vw)" },
    maskImage: { default: null, [media.portrait]: "linear-gradient(transparent, #000 16%)" },
    backgroundImage: { default: "var(--milos)", [media.portrait]: "var(--milos-portrait)" },
    backgroundSize: { default: "100% 100%", [media.portrait]: "cover", "@media (min-aspect-ratio: 8/5)": "cover" },
    backgroundPosition: { default: "50% 20%", [media.portrait]: "50% 71%" },
  },
});
