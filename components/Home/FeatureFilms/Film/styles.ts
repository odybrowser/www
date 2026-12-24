import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  film: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    width: { default: "100%", [media.stacked]: "94%" },
  },
  peek: {
    marginTop: { default: "6vw", [media.stacked]: 0 },
    justifySelf: { default: "auto", [media.stacked]: "end" },
  },
  video: {
    order: 1,
    display: "block",
    width: "100%",
    aspectRatio: "972 / 750",
    borderRadius: { default: "clamp(7px, 0.77vw, 17px)", [media.stacked]: 10 },
    boxShadow: "0 5px 9px #00234210, 0 18px 25px -7px #07377726",
    backgroundColor: "#3986c4",
  },
  byline: {
    display: "flex",
    alignItems: "center",
    gap: { default: "1.8vw", [media.stacked]: "min(4vw, 28px)" },
    justifyContent: { default: "start", [media.stacked]: "space-between" },
    paddingInline: { default: "1vw 0", [media.stacked]: 0 },
  },
  peekByline: {
    flexDirection: { default: "row", [media.stacked]: "row-reverse" },
    justifyContent: "start",
  },
  title: {
    margin: 0,
    fontFamily: font.display,
    fontSize: { default: "4vw", [media.stacked]: "min(12.1vw, 72px)" },
    fontWeight: 400,
    lineHeight: 1.04,
    letterSpacing: "-0.044em",
    WebkitTextStrokeWidth: "0.008em",
  },
  emphasis: {
    color: "light-dark(#0956a5, #93cfff)",
  },
  description: {
    marginBlock: { default: "0.65em 1.25em", [media.stacked]: "0.65em 1em" },
    marginLeft: { default: "1vw", [media.stacked]: 0 },
    maxWidth: "20em",
    textWrap: "balance",
    fontSize: { default: "max(14px, 1.42vw)", [media.stacked]: "clamp(16px, 4.36vw, 21px)" },
    lineHeight: 1.35,
    letterSpacing: "-0.022em",
  },
  peekDescription: {
    marginLeft: { default: "1vw", [media.stacked]: "calc(44px + min(4vw, 28px))" },
  },
  control: {
    display: "grid",
    placeItems: "center",
    color: "light-dark(white, #092142)",
    flexShrink: 0,
    width: { default: "max(44px, 3.65vw)", [media.stacked]: 44 },
    aspectRatio: "1",
    borderWidth: 0,
    padding: 0,
    borderRadius: "50%",
    backgroundColor: { default: "light-dark(#095bb6, #abdafa)", ":hover": "light-dark(#003f91, #d2edff)" },
    cursor: "pointer",
    outlineColor: "light-dark(#0956a5, #93cfff)",
    transition: { default: "background-color 180ms", [media.calm]: "none" },
    "::after": {
      content: '""',
      position: "absolute",
      inset: 0,
    },
  },
  icon: {
    width: "100%",
  },
  progress: {
    transition: { default: "stroke-dashoffset 250ms linear", [media.calm]: "none" },
  },
});
