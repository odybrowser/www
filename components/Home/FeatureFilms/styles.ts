import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  section: {
    display: "grid",
    gridTemplateColumns: { default: "repeat(3, minmax(0, 1fr))", [media.stacked]: "minmax(0, 1fr)" },
    gap: { default: "2.4vw", [media.stacked]: "clamp(56px, 16vw, 100px)" },
    padding: { default: "0 5% 6.9vw 6%", [media.stacked]: "0 6% clamp(70px, 17vw, 130px)" },
    alignItems: "start",
    backgroundColor: "#fffcf6",
    color: "#001b42",
  },
});
