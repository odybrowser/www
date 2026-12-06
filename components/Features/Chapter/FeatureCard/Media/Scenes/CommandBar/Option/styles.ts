import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  option: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    margin: "4px 6px",
    borderRadius: 9,
  },
  on: {
    backgroundColor: "#ecebf3",
  },
  kind: {
    marginLeft: "auto",
    font: `12px ${font.sans}`,
    color: "#888",
  },
});
