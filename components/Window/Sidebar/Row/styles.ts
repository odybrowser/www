import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
  row: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    padding: "7px 8px",
    borderRadius: 8,
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  on: {
    backgroundColor: "rgba(255, 255, 255, 0.78)",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
  },
  inside: {
    marginLeft: 16,
  },
  end: {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  chevron: {
    width: 16,
    textAlign: "center",
    color: "rgba(20, 18, 30, 0.5)",
    fontSize: 12,
  },
  sound: {
    marginLeft: "auto",
    fontSize: 11,
    opacity: 0.6,
  },
});
