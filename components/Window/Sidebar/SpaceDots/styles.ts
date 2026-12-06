import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
  spaces: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "center",
    gap: 12,
    padding: "8px 0 4px",
  },
  space: {
    fontStyle: "normal",
    fontSize: 12,
    color: "rgba(20, 18, 30, 0.35)",
    width: 22,
    height: 22,
    display: "grid",
    placeItems: "center",
    borderRadius: 6,
  },
  on: {
    color: "rgba(20, 18, 30, 0.9)",
    backgroundColor: "rgba(255, 255, 255, 0.45)",
  },
});
