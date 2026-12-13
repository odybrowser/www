import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  hero: {
    position: "relative",
    isolation: "isolate",
    overflowX: "clip",
    height: "var(--hero-height)",
    backgroundColor: "#ccefff",
    backgroundImage: { default: null, [media.portrait]: "linear-gradient(#b7e5fe, #c5edff 49%, #9ad3ff)" },
    color: "#001b42",
    "::after": {
      content: '""',
      position: "absolute",
      pointerEvents: "none",
      insetInline: 0,
      top: "100%",
      transform: "translateY(-50%)",
      height: { default: "min(8.33vw, 13svh)", [media.compact]: "min(21vw, 11svh)" },
      backgroundImage: {
        default: "url(/hero/sea-foam.webp)",
        [media.compact]: "url(/hero/sea-foam-narrow.webp)",
      },
      backgroundSize: "100% 100%",
    },
  },
});
