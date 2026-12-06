import * as stylex from "@stylexjs/stylex";
import { font } from "@/styles/tokens.stylex";

// The made-up web pages shown inside the drawn window.
export const styles = stylex.create({
  picture: {
    display: "block",
    width: "100%",
    height: "100%",
  },
  site: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "14px 30px",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
    font: `12px ${font.sans}`,
    color: "#777",
    whiteSpace: "nowrap",
  },
  siteName: {
    font: `600 18px ${font.serif}`,
    color: "#1c1b22",
    marginRight: "auto",
    letterSpacing: "-0.01em",
  },
  article: {
    padding: "22px 30px",
  },
  articleSmall: {
    padding: "16px 20px",
  },
  kicker: {
    font: `600 11px ${font.sans}`,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  tint: (color: string) => ({ color }),
  title: {
    font: `400 34px / 1.05 ${font.serif}`,
    letterSpacing: "-0.02em",
    margin: "8px 0",
  },
  titleSmall: {
    fontSize: 24,
  },
  titleUnderVideo: {
    fontSize: 26,
    marginTop: 14,
  },
  deck: {
    font: `15px / 1.45 ${font.sans}`,
    color: "#555",
    margin: "0 0 14px",
  },
  photo: {
    display: "block",
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 14,
  },
  text: {
    font: "14px / 1.6 Georgia, serif",
    color: "#333",
    margin: "0 0 10px",
  },
  link: {
    color: "#c2410c",
    textDecoration: "underline",
    textUnderlineOffset: 2,
  },
  tasks: {
    font: `14px / 1.5 ${font.sans}`,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  task: {
    padding: "9px 0",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#f0f0f0",
    display: "flex",
    gap: 10,
  },
  box: {
    fontStyle: "normal",
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#bbb",
    display: "grid",
    placeItems: "center",
    fontSize: 11,
    flex: "none",
  },
  boxTicked: {
    backgroundColor: "#2f7d52",
    borderColor: "#2f7d52",
    color: "#fff",
  },
  taskDone: {
    color: "#888",
    textDecoration: "line-through",
  },
  formula: {
    font: `italic 400 54px / 1 ${font.serif}`,
    textAlign: "center",
    padding: "30px 0",
    backgroundColor: "#faf7f2",
    borderRadius: 8,
    marginBottom: 14,
  },
  video: {
    position: "relative",
    height: 300,
    borderRadius: 10,
    overflow: "hidden",
  },
  map: {
    height: 150,
    borderRadius: 8,
    marginBottom: 14,
    overflow: "hidden",
  },
  notes: {
    margin: 0,
    paddingLeft: 18,
    font: `13px / 1.6 ${font.sans}`,
    color: "#333",
  },
});
