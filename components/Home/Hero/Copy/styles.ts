import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  title: {
    position: "absolute",
    top: { default: "27%", [media.portrait]: "25.8%" },
    transform: "translateY(-50%)",
    margin: 0,
    width: "100%",
    paddingRight: "0.04em",
    fontFamily: font.display,
    fontSize: { default: "min(15.35vw, 24svh)", [media.portrait]: "min(27.5vw, 14.4svh)" },
    fontWeight: 400,
    lineHeight: { default: 1, [media.portrait]: 0.84 },
    letterSpacing: "-0.023em",
    wordSpacing: "-0.028em",
    WebkitTextStrokeWidth: "0.015em",
    color: "#00193f",
    textAlign: "center",
    whiteSpace: "nowrap",
  },
  web: {
    display: { default: "inline", [media.portrait]: "block" },
    letterSpacing: "-0.022em",
    fontSize: { default: "1.045em", [media.portrait]: "1.14em" },
  },
  action: {
    position: "absolute",
    top: { default: "4.2%", [media.portrait]: "42.5%" },
    right: { default: "4.9%", [media.portrait]: "50%" },
    transform: { default: null, [media.portrait]: "translateX(50%)" },
    gap: 10,
    padding: "0 1.33em",
    minHeight: "3.03em",
    fontSize: {
      default: "clamp(15px, 1.17vw, 22px)",
      [media.portrait]: "clamp(15px, 4vw, 19px)",
      [media.landscapePhone]: "clamp(12px, 2.1vw, 15px)",
    },
    fontWeight: 570,
    letterSpacing: "-0.025em",
    backgroundColor: { default: "#051f40", ":hover": "#123965" },
    boxShadow: "0 2px 5px #00203c12",
  },
});
