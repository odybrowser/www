import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  scene: {
    position: "absolute",
    zIndex: -1,
    insetInline: 0,
    bottom: 0,
    height: { default: "100%", [media.portrait]: "min(81%, 169vw)" },
    maskImage: { default: null, [media.portrait]: "linear-gradient(transparent, #000 27%)" },
    "::after": {
      content: '""',
      position: "absolute",
      inset: "81% 0 0",
      backgroundImage: "linear-gradient(transparent, #001d6052)",
    },
  },
  art: {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: {
      default: "50% 43%",
      "@media (min-aspect-ratio: 168/100) and (min-height: 531px)": "50% 50%",
      [media.portrait]: "40% 50%",
    },
  },
});
