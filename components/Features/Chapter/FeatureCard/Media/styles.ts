import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  clip: {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center top",
  },
  placeholder: {
    display: "grid",
    placeItems: "center",
    width: "100%",
    height: "100%",
    backgroundImage: `repeating-linear-gradient(135deg, ${color.paper2} 0 6px, #f1ede4 6px 12px)`,
    color: color.ink2,
    font: `13px ${font.mono}`,
  },
});
