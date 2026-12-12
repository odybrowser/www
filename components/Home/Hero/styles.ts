import * as stylex from "@stylexjs/stylex";
import { color, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  hero: {
    display: "flex",
    flexDirection: "column",
    minHeight: "min(100svh, 86vw, 1040px)",
    paddingBottom: { default: 36, [media.compact]: 48 },
    color: "#0c1931",
    backgroundImage: `linear-gradient(transparent 90%, ${color.paper}),
      radial-gradient(ellipse 60% 60% at 4% 54%, #c4dcff8a, transparent),
      radial-gradient(ellipse 65% 47% at 86% 32%, #dcdafe8c, transparent),
      radial-gradient(ellipse 79% 28% at 60% 78%, #b1e8ff88, transparent),
      linear-gradient(#fff, #f6fbff 72%, #fff)`,
  },
  content: {
    marginBlock: "auto",
    textAlign: "center",
  },
});
