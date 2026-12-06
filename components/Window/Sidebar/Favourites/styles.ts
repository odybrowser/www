import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
  favs: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 6,
  },
  fav: {
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    display: "grid",
    placeItems: "center",
  },
});
