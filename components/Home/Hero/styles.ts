import * as stylex from "@stylexjs/stylex";
import { color, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  hero: {
    position: "relative",
    isolation: "isolate",
    overflowX: "clip",
    height: "var(--hero-height)",
    backgroundColor: "light-dark(#ccefff, #011139)",
    backgroundImage: {
      default: null,
      [media.portrait]:
        "linear-gradient(light-dark(#b7e5fe, #020d2d), light-dark(#c5edff, #00154b) 49%, light-dark(#9ad3ff, #053382))",
    },
    color: color.navy,
    "::before": {
      content: '""',
      position: "absolute",
      zIndex: -1,
      inset: "0 0 auto",
      height: "min(32%, 49vw)",
      backgroundImage: {
        default: "radial-gradient(ellipse 6% 14% at 12.4% 27%, light-dark(transparent, #00134c) 20%, transparent)",
        [media.portrait]: "var(--stars, none)",
      },
      backgroundSize: "100% auto",
      maskImage: "linear-gradient(black 15%, transparent 93%)",
    },
    "::after": {
      content: '""',
      position: "absolute",
      pointerEvents: "none",
      insetInline: 0,
      top: "100%",
      transform: "translateY(-50%)",
      height: { default: "min(8.33vw, 13svh)", [media.compact]: "min(21vw, 11svh)" },
      maskImage: {
        default: "url(/hero/sea-foam.webp)",
        [media.compact]: "url(/hero/sea-foam-narrow.webp)",
      },
      maskSize: "100% 100%",
      backgroundColor: "light-dark(#fefbf4, #061c39)",
    },
  },
});
