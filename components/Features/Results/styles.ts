import * as stylex from "@stylexjs/stylex";
import { color, font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  results: {
    marginInline: "auto",
    width: { default: "86%", [media.compact]: "89%" },
    maxWidth: 1280,
    minHeight: "55svh",
    paddingBlock: "clamp(28px, 4vw, 62px)",
    overflowWrap: "anywhere",
  },
  heading: { font: `400 clamp(36px,4.4vw,68px)/1.07 ${font.serif}`, letterSpacing: "-0.044em", margin: "0 0 .68em" },
  term: { color: color.link },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,300px),1fr))",
    gap: "clamp(14px, 1.65vw, 24px)",
    marginTop: "clamp(18px, 2vw, 30px)",
  },
  gallery: {
    gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
  },
  wide: {
    "@media (min-width: 750px)": {
      display: "grid",
      gridTemplateColumns: "46% 1fr",
      alignItems: "center",
      overflow: "hidden",
    },
  },
  large: {
    "@media (min-width: 750px)": {
      fontFamily: font.serif,
      fontSize: "clamp(36px, 3.3vw, 52px)",
      lineHeight: 1.04,
      fontWeight: 400,
    },
  },
  card: {
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "light-dark(#e8f3fc, #0d2a50)",
    ":nth-child(3n+2)": { backgroundColor: "light-dark(#e6f3ee,#0c343c)" },
    ":nth-child(3n)": { backgroundColor: "light-dark(#f3ecfc,#272950)" },
  },
  illustrated: {
    backgroundColor: "light-dark(#fffefd,#102d52)",
    boxShadow: "0 4px 18px #0c284610",
  },
  drawing: { overflow: "hidden" },
  image: { display: "block", width: "100%", aspectRatio: "1.5", objectFit: "cover" },
  film: { borderRadius: 0, boxShadow: "none", aspectRatio: "1.5" },
  copy: { padding: "clamp(20px,1.8vw,28px)" },
  name: { fontSize: "clamp(18px,1.6vw,24px)", fontWeight: 600, letterSpacing: "-0.028em", lineHeight: 1.2, margin: 0 },
  text: {
    fontSize: "clamp(15px,1.18vw,18px)",
    lineHeight: 1.46,
    color: "light-dark(#415b7b,#c2d6ee)",
    margin: "0.58em 0 0",
  },
  partial: { color: "light-dark(#8d4b02,#ffd4a5)", fontWeight: 600 },
});
