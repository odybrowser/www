import * as stylex from "@stylexjs/stylex";
import { color, font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(18px, 2.3vw, 33px)",
    padding: "20px clamp(16px, 3.3vw, 40px)",
    font: `560 16px / 1 ${font.sans}`,
  },
  logo: {
    font: `400 36px / 1 ${font.serif}`,
    marginRight: "auto",
    display: "flex",
    alignItems: "center",
    gap: 9,
  },
  home: {
    position: "absolute",
    insetInline: { default: "4.9%", [media.portrait]: "6%" },
    top: { default: "4.2%", [media.portrait]: "4%" },
    padding: 0,
    fontSize: { default: "clamp(16px, 1.56vw, 26px)", [media.landscapePhone]: "clamp(13px, 2.25vw, 16px)" },
    fontWeight: 540,
    letterSpacing: "-0.028em",
  },
  homeLogo: {
    fontFamily: font.sans,
    fontSize: { default: "clamp(34px, 3.1vw, 58px)", [media.portrait]: "clamp(31px, 8.8vw, 48px)" },
    fontWeight: 775,
    letterSpacing: "-0.056em",
    gap: "0.18em",
  },
  homeIcon: {
    width: "1.15em",
    height: "auto",
  },
  links: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    display: { default: "flex", [media.portrait]: "none" },
    gap: "3.6vw",
  },
  toggle: {
    display: { default: "none", [media.portrait]: "grid" },
    placeItems: "center",
    color: "inherit",
    backgroundColor: "transparent",
    borderWidth: 0,
    cursor: "pointer",
    width: 44,
    height: 44,
    padding: 0,
  },
  menu: {
    borderWidth: 0,
    borderRadius: 18,
    backgroundColor: "#fffdf8",
    color: "#001b42",
    boxShadow: "0 12px 40px #001b4229",
    inset: "calc(4svh + 62px) 6% auto auto",
    margin: 0,
    padding: "12px 24px",
  },
  menuLinks: {
    display: "grid",
    minWidth: 134,
    lineHeight: "32px",
    fontSize: 18,
  },
  item: {
    padding: "6px 0",
    boxShadow: { default: null, ":hover": `inset 0 -1.5px 0 ${color.ink}` },
  },
  itemOn: {
    boxShadow: `inset 0 -1.5px 0 ${color.ink}`,
  },
});
