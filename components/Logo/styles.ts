import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  link: { fontSize: "clamp(min(8.2vw, 34px), 2.95vw, 45px)" },
  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.16em",
    font: `400 1em / 1 ${font.serif}`,
    letterSpacing: "-0.04em",
  },
  icon: { width: "1.03em", height: "auto" },
});
