import * as stylex from "@stylexjs/stylex";
import { color, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  section: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: { default: "repeat(3, minmax(0, 1fr))", [media.stacked]: "minmax(0, 1fr)" },
    gap: { default: "3vw", [media.stacked]: "clamp(82px, 24vw, 166px)" },
    paddingBlock: { default: "10vw 6vw", [media.stacked]: "clamp(56px, 15vw, 100px) clamp(48px, 13vw, 90px)" },
    paddingInline: { default: "4vw", [media.stacked]: "max(6.5vw, 50% - 300px)" },
    alignItems: "start",
    backgroundColor: "light-dark(#fffcf6, #061c39)",
    color: color.navy,
  },
  route: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  },
});
