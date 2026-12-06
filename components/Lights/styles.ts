import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
  lights: {
    display: "flex",
    gap: 7,
    padding: "4px 2px 2px",
  },
  light: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    boxShadow: "inset 0 0 0 0.5px rgba(0, 0, 0, 0.15)",
  },
  small: {
    width: 10,
    height: 10,
  },
  red: {
    backgroundColor: "#ff5f57",
  },
  amber: {
    backgroundColor: "#febc2e",
  },
  green: {
    backgroundColor: "#28c840",
  },
});
