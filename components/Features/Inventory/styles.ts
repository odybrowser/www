import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  lede: {
    margin: "-14px 0 20px",
    fontSize: 16,
  },
  link: {
    textDecoration: "underline",
    textUnderlineOffset: 3,
  },
  rest: {
    display: "grid",
    gridTemplateColumns: { default: "1fr 1fr", [media.narrow]: "1fr" },
    gap: "0 40px",
    marginTop: 8,
  },
});
