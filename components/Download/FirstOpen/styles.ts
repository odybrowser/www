import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
  firstOpen: {
    maxWidth: 900,
    margin: "0 auto",
    paddingTop: "clamp(32px, 5vw, 56px)",
  },
  steps: {
    listStyle: "none",
    counterReset: "step",
    display: "grid",
    gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 760px)": "1fr" },
    gap: 16,
    padding: 0,
    margin: "34px 0 0",
  },
});
