import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";

const STACKED = "@media (max-width: 900px)";

export const styles = stylex.create({
  open: {
    display: "grid",
    gridTemplateColumns: { default: "1fr 1fr", [STACKED]: "1fr" },
    gap: { default: 56, [STACKED]: 32 },
    alignItems: "start",
  },
  half: {
    minWidth: 0,
  },
  values: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
    margin: "22px 0 26px",
  },
  value: {
    font: `14px ${font.sans}`,
    padding: "8px 13px",
    borderRadius: 999,
    boxShadow: `inset 0 0 0 1px ${color.rule}`,
    backgroundColor: "#fff",
    "::before": {
      content: '"✓ "',
      color: color.ok,
    },
  },
  layers: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
});
