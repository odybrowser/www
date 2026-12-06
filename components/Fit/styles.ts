import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

// Drawings of the app are set in the Mac's own fonts, not the site's.
export const mac = stylex.createTheme(font, {
  sans: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  serif: "Georgia, serif",
});

export const styles = stylex.create({
  fit: (aspectRatio: string) => ({
    position: "relative",
    overflow: "hidden",
    aspectRatio,
  }),
  spill: {
    overflow: "visible",
  },
  drawing: (width: number, height: number) => ({
    position: "absolute",
    left: 0,
    top: 0,
    width,
    height,
    transformOrigin: "0 0",
    transform: "scale(var(--z, 1))",
  }),
});
