import * as stylex from "@stylexjs/stylex";
import { color, font, space } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  article: {
    maxWidth: 720,
    marginInline: "auto",
    marginBlock: "36px 64px",
    width: `calc(100% - 2 * ${space.gutter})`,
    font: `17px / 1.65 ${font.sans}`,
    overflowWrap: "anywhere",
  },
  title: {
    margin: "56px 0 20px",
    font: `400 clamp(44px, 7vw, 72px) / 1.03 ${font.serif}`,
    letterSpacing: "-0.035em",
  },
  heading: {
    margin: "44px 0 12px",
    font: `400 clamp(31px, 4vw, 40px) / 1.1 ${font.serif}`,
    letterSpacing: "-0.02em",
    scrollMarginTop: 24,
  },
  list: { display: "grid", gap: 12, paddingInlineStart: "1.3em" },
  link: { color: color.link, textDecoration: "underline", textUnderlineOffset: "0.18em" },
});
