import * as stylex from "@stylexjs/stylex";

export const styles = stylex.create({
  frame: {
    display: "block",
    position: "relative",
    width: "100%",
    aspectRatio: "696 / 500",
    borderRadius: "clamp(10px, 1.35vw, 19px)",
    overflow: "hidden",
    boxShadow: "0 4px 14px #091a3414",
    backgroundColor: "#102344",
    borderWidth: 0,
    padding: 0,
    cursor: "pointer",
  },
  poster: { display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "left center" },
  video: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", opacity: 0 },
  visible: { opacity: 1, backgroundColor: "#102344" },
});
