import * as stylex from "@stylexjs/stylex";
import { color, home, space } from "@/styles/tokens.stylex";

export const ink = stylex.createTheme(color, { ink: "#261e32" });
export const gutter = stylex.createTheme(space, { gutter: home.edge });

export const styles = stylex.create({
  home: {
    color: color.ink,
    paddingBottom: 64,
  },
});
