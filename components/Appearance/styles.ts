import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  control: {
    display: "flex",
    width: "fit-content",
    backgroundColor: "light-dark(#09274b10, #ffffff18)",
    borderRadius: 99,
    borderWidth: 0,
    padding: 3,
    margin: 0,
    color: "light-dark(#334968, #d6e6fa)",
    font: `550 14px/1 ${font.sans}`,
    letterSpacing: "-0.02em",
  },
  option: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    minHeight: { default: 34, "@media (pointer: coarse)": 40 },
    paddingInline: "clamp(12px, 3vw, 17px)",
    borderRadius: 99,
    textTransform: "capitalize",
    backgroundColor: { default: "transparent", ":hover": "light-dark(#ffffff66,#ffffff10)" },
    ":has(:focus-visible)": { outline: "2px solid light-dark(#095bb6, #93cfff)", outlineOffset: 1 },
  },
  input: {
    position: "absolute",
    inset: 0,
    height: "100%",
    width: "100%",
    margin: 0,
    opacity: 0,
    cursor: "pointer",
  },
  selected: {
    color: "light-dark(#001b42, #fff)",
    backgroundColor: "light-dark(white, #456185)",
    boxShadow: "0 1px 4px #04183230, 0 0 0 0.5px #0418320d",
  },
});
