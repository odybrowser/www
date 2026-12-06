import * as stylex from "@stylexjs/stylex";
import { font, space } from "@/styles/tokens.stylex";

/** A chapter of the page: the headline chapters and the inventory after them. */
export const chapter = stylex.create({
  chapter: {
    padding: `clamp(48px, 6vw, 70px) ${space.gutter} 0`,
    // Leaves room for the sticky bar when a link jumps here.
    scrollMarginTop: 40,
  },
  label: {
    display: "block",
  },
  title: {
    font: `400 clamp(32px, 3.9vw, 46px) / 1.05 ${font.serif}`,
    letterSpacing: "-0.025em",
    margin: "12px 0 28px",
  },
});
