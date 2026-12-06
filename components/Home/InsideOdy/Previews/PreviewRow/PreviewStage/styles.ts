import * as stylex from "@stylexjs/stylex";
import { home } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  stage: {
    position: "relative",
    isolation: "isolate",
    minWidth: 0,
    borderRadius: `max(8px, calc(0.7 * ${home.u}))`,
    overflow: "hidden",
    "::before": {
      content: '""',
      position: "absolute",
      zIndex: -1,
      inset: 0,
      backgroundImage: "radial-gradient(closest-side, rgba(237, 223, 207, 0.73), transparent)",
    },
  },
  cool: {
    "::before": {
      backgroundImage: "radial-gradient(closest-side, rgba(217, 231, 224, 0.69), transparent)",
    },
  },
  second: {
    gridArea: "1 / 2",
  },
  cover: {
    position: "absolute",
    inset: 0,
    appearance: "none",
    borderStyle: "none",
    padding: 0,
    backgroundColor: "transparent",
    cursor: "pointer",
  },
});
