import * as stylex from "@stylexjs/stylex";
import { color, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  page: {
    isolation: "isolate",
    overflowX: "clip",
    backgroundColor: "light-dark(#fdfaf6, #061c39)",
    color: color.navy,
    minHeight: "100svh",
    paddingBottom: 60,
  },
  wrap: {
    maxWidth: 1400,
    width: { default: "91%", [media.compact]: "90%" },
    marginInline: "auto",
  },
  sky: {
    position: "absolute",
    pointerEvents: "none",
    inset: "0 0 auto",
    height: { default: "clamp(520px, 49vw, 760px)", [media.compact]: "calc(270px + 96vw)" },
    zIndex: -1,
    backgroundImage:
      "linear-gradient(light-dark(#fdfaf6, #061c39) 4%, light-dark(#eaf7fe, #092348) 16%, light-dark(#cceeff, #0a2f60) 33%, light-dark(#b0e4ff, #10447b) 70%, light-dark(#caedff, #0b2c58) 87%, light-dark(#fdfaf6, #061c39))",
  },
  searchSky: {
    height: "max(100svh, min(80vw, 1220px))",
    backgroundImage:
      "radial-gradient(ellipse 69% 63% at 89% 48%, light-dark(#a2ddff, #113966) 0%, light-dark(#cbeeff, #0a2d59) 52%, transparent 100%)",
  },
  gallery: {
    display: "grid",
    gridTemplateColumns: { default: "repeat(3,minmax(0,1fr))", [media.compact]: "1fr" },
    gap: { default: "clamp(12px, 1.2vw, 20px)", [media.compact]: 12 },
    marginBottom: { default: "clamp(32px,3.3vw,54px)", [media.compact]: 32 },
  },
  source: {
    display: "inline-block",
    marginTop: 40,
    color: color.link,
    textDecoration: { default: "none", ":hover": "underline" },
  },
  footer: { paddingInline: 0 },
});
