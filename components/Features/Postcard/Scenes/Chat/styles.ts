import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  chat: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 30px 60px -30px rgba(20, 10, 40, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.08)",
    font: `13px / 1.45 ${font.sans}`,
    color: "#333",
  },
  top: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "11px 14px",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
    fontWeight: 600,
  },
  address: {
    color: "#1a73e8",
  },
});
