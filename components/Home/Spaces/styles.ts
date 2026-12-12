import * as stylex from "@stylexjs/stylex";
import { font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  section: {
    display: "flex",
    flexDirection: { default: "row", [media.stacked]: "column" },
    alignItems: "center",
    justifyContent: "space-between",
    gap: { default: "4%", [media.stacked]: 40 },
    padding: { default: "7.2vw 5vw 7.6vw 6vw", [media.stacked]: "68px 0 82px" },
    overflow: "clip",
    backgroundImage: "linear-gradient(#fefbf4, #fffcf6)",
    color: "#001b42",
  },
  copy: {
    width: { default: "31vw", [media.stacked]: "90%" },
    flexShrink: 0,
    textAlign: { default: "left", [media.stacked]: "center" },
  },
  title: {
    fontFamily: font.display,
    fontSize: { default: "5.9vw", [media.stacked]: "clamp(48px, 14.1vw, 82px)" },
    fontWeight: 400,
    lineHeight: 0.95,
    letterSpacing: "-0.045em",
    WebkitTextStrokeWidth: "0.008em",
    margin: 0,
  },
  emphasis: {
    color: "#0956a5",
  },
  text: {
    fontSize: { default: "clamp(16px, 1.45vw, 24px)", [media.stacked]: 17 },
    lineHeight: 1.45,
    margin: { default: "1.2em 0 0", [media.stacked]: "20px auto 0" },
    letterSpacing: "-0.022em",
    maxWidth: "20.4em",
    textWrap: "pretty",
  },
  link: {
    display: "inline-flex",
    alignItems: "center",
    fontSize: "clamp(16px, 1.28vw, 21px)",
    gap: 8,
    fontWeight: 600,
    letterSpacing: "-0.025em",
    marginTop: "1.4em",
    textDecoration: { default: null, ":hover": "underline" },
    textUnderlineOffset: 4,
  },
  browser: {
    width: { default: "55vw", [media.stacked]: "clamp(480px, 140vw, 658px)" },
    flexShrink: 0,
    alignSelf: { default: "center", [media.compact]: "flex-start" },
    marginLeft: { default: 0, [media.compact]: "6%" },
  },
  window: {
    display: "block",
    width: "100%",
    height: "auto",
    filter: "drop-shadow(0 6px 10px #00234212) drop-shadow(0 22px 22px #09367626)",
  },
});
