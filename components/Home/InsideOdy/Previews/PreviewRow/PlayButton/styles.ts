import * as stylex from "@stylexjs/stylex";
import { color, font, home } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  play: {
    appearance: "none",
    borderStyle: "none",
    padding: 0,
    backgroundColor: "transparent",
    color: "inherit",
    display: "flex",
    alignItems: "center",
    gap: "0.6em",
    cursor: "pointer",
    font: `650 max(15px, calc(1.15 * ${home.u})) / 1 ${font.sans}`,
    outline: { default: null, ":focus-visible": `2px solid ${color.ink}` },
    outlineOffset: 4,
  },
  icon: {
    width: "1.55em",
    height: "1.55em",
    fill: "currentColor",
  },
  ring: {
    fill: "none",
    stroke: "#746b7e",
  },
});
