import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  icon: {
    display: "inline-grid",
    placeItems: "center",
    width: 16,
    height: 16,
    borderRadius: 4,
    flex: "none",
    color: "#fff",
    font: `700 10px / 1 ${font.sans}`,
  },
  tile: {
    width: 19,
    height: 19,
    borderRadius: 5,
    fontSize: 11,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 8,
    fontSize: 13,
  },
  tint: (backgroundColor: string) => ({ backgroundColor }),
});
