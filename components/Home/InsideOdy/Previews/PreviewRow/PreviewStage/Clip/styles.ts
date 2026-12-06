import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
  clip: {
    display: "block",
    width: "100%",
    height: "100%",
    aspectRatio: "800 / 420",
    objectFit: "cover",
    objectPosition: "center top",
  },
});
