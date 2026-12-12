import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  hero: {
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    height: "100svh",
    minHeight: { default: "max(320px, 45vw)", [media.portrait]: "min(145vw, 900px)" },
    maxHeight: "230vw",
    backgroundColor: "#ccefff",
    backgroundImage: { default: null, [media.portrait]: "linear-gradient(#b7e5fe, #c5edff 49%, #9ad3ff)" },
    color: "#001b42",
  },
  info: {
    position: "absolute",
    insetInline: { default: "4.9%", [media.portrait]: "6%" },
    bottom: { default: "4.8%", [media.portrait]: "4%" },
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    color: "white",
    fontSize: { default: "clamp(16px, 1.58vw, 26px)", [media.portrait]: "clamp(14px, 3.85vw, 19px)" },
    fontWeight: 500,
    letterSpacing: "-0.022em",
    textShadow: "0 1px 8px #0021609e",
  },
  location: {
    display: "flex",
    alignItems: "center",
    gap: "0.53em",
  },
  explore: {
    display: "flex",
    alignItems: "center",
    gap: { default: "1em", [media.portrait]: 11 },
    outlineColor: "currentColor",
    textDecoration: { default: null, ":hover": "underline" },
    textUnderlineOffset: 4,
  },
  arrow: {
    width: { default: "2.58em", [media.portrait]: "2.68em" },
    aspectRatio: "1",
    borderWidth: 1.6,
    borderStyle: "solid",
    borderColor: "currentColor",
    borderRadius: "50%",
    padding: "0.62em",
  },
});
