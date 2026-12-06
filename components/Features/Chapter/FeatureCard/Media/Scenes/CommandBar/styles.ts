import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  bar: {
    position: "absolute",
    left: 150,
    top: 76,
    width: 420,
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    borderRadius: 14,
    overflow: "hidden",
    boxShadow: "0 30px 70px -20px rgba(20, 10, 40, 0.6), 0 0 0 1px rgba(0, 0, 0, 0.1)",
    font: `14px / 1.2 ${font.sans}`,
    color: "#1c1b22",
  },
  typed: {
    padding: "15px 18px",
    fontSize: 17,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
  },
  caret: {
    display: "inline-block",
    width: 1.5,
    height: 19,
    backgroundColor: "#3a7af0",
    verticalAlign: "-3px",
    marginLeft: 1,
  },
});
