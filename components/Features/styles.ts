import * as stylex from "@stylexjs/stylex";
import { color, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  page: {
    isolation: "isolate",
    overflowX: "clip",
    backgroundColor: "light-dark(#fffaf4, #061c39)",
    color: color.navy,
    minHeight: "100svh",
    paddingBottom: 60,
  },
  wrap: {
    maxWidth: 1280,
    width: { default: "86%", [media.compact]: "89%" },
    marginInline: "auto",
  },
  footer: { paddingInline: 0 },
});
