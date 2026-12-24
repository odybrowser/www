import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  row: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    color: color.ink2,
    font: `400 12px/16px ${font.sans}`,
    letterSpacing: "normal",
  },
  control: {
    display: "flex",
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#0071e3",
    padding: 1,
    margin: 0,
    color: "light-dark(#0068cf, #65b5ff)",
  },
  option: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    minWidth: 42,
    minHeight: 20,
    borderRadius: 10,
    textTransform: "capitalize",
    backgroundColor: { default: "transparent", ":hover": "light-dark(#0071e315,#65b5ff22)" },
    ":has(:focus-visible)": { outline: "2px solid light-dark(#001b42, #fff)", outlineOffset: 2 },
  },
  input: {
    position: "absolute",
    inset: "50% 0 auto",
    transform: "translateY(-50%)",
    height: { default: 24, "@media (pointer: coarse)": 44 },
    width: "100%",
    margin: 0,
    opacity: 0,
    cursor: "pointer",
  },
  selected: {
    color: "white",
    backgroundColor: "#0071e3",
  },
});
