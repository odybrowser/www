import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  copy: {
    display: "flex",
    flexDirection: { default: "row", [media.tablet]: "column" },
    alignItems: "center",
    justifyContent: "center",
    gap: { default: 24, [media.tablet]: 18, [media.compact]: 23 },
    marginTop: { default: "clamp(34px, 5.3svh, 66px)", [media.compact]: "clamp(32px, 6svh, 55px)" },
    paddingInline: 16,
  },
  title: {
    margin: 0,
    maxWidth: { default: null, [media.tablet]: 460, [media.compact]: 373 },
    fontSize: { default: "clamp(18px, 1.47vw, 23px)", [media.compact]: "clamp(19px, 5.6vw, 24px)" },
    fontWeight: { default: 470, [media.compact]: 500 },
    letterSpacing: "-0.035em",
    lineHeight: { default: 1.42, [media.compact]: 1.24 },
    textWrap: "balance",
    color: "#182941",
  },
  action: {
    gap: 10,
    padding: "0 24px",
    minHeight: 52,
    fontSize: 17,
    fontWeight: 570,
    letterSpacing: "-0.023em",
    backgroundColor: { default: "#0c1931", ":hover": "#20365b" },
    boxShadow: "inset 0 1px 2px #ffffff25, 0 3px 8px #12204712, 0 12px 20px -13px #18254555",
  },
});
