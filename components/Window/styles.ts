import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  win: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "230px 1fr",
    padding: "8px 8px 8px 0",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow:
      "0 40px 80px -30px rgba(30, 20, 60, 0.55), 0 0 0 1px rgba(0, 0, 0, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.3)",
    height: "100%",
    font: `13px / 1.2 ${font.sans}`,
    color: "rgba(20, 18, 30, 0.86)",
  },
  bare: {
    gridTemplateColumns: "1fr",
    paddingLeft: 8,
  },
  solo: {
    gridTemplateColumns: "1fr",
    padding: "8px 0",
  },
  fill: (backgroundImage: string) => ({ backgroundImage }),
  pages: {
    display: "grid",
    gridAutoFlow: "column",
    gridAutoColumns: "1fr",
    gap: 6,
    minWidth: 0,
    minHeight: 0,
  },
  page: {
    position: "relative",
    backgroundColor: "#fff",
    borderRadius: 9,
    overflow: "hidden",
    boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.05), 0 2px 10px rgba(0, 0, 0, 0.08)",
    color: "#1c1b22",
    minWidth: 0,
  },
});
