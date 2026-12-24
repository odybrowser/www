import * as stylex from "@stylexjs/stylex";
import { color, home, media, space } from "@/styles/tokens.stylex";

export const ink = stylex.createTheme(color, { ink: "light-dark(#261e32, #fff9ed)" });
export const gutter = stylex.createTheme(space, { gutter: home.edge });

export const styles = stylex.create({
  home: {
    "--hero-height": { default: "clamp(45vw, 100svh, 72vw)", [media.portrait]: "clamp(430px, 79svh, 153vw)" },
    color: color.ink,
    paddingBottom: 64,
  },
});
