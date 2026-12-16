import * as stylex from "@stylexjs/stylex";
import { color } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  scene: {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
  },
  paper: {
    backgroundColor: color.paper2,
  },
  wall: (a: string, b: string, c: string) => ({
    position: "absolute",
    inset: 0,
    backgroundImage: `radial-gradient(50% 60% at 18% 30%, ${a}, transparent 70%), radial-gradient(45% 55% at 85% 20%, ${b}, transparent 70%), radial-gradient(60% 60% at 60% 100%, ${c}, transparent 70%), linear-gradient(160deg, #8f86d9, #e98fb3 55%, #f3b98a)`,
  }),
  zoom: (transform: string) => ({
    position: "absolute",
    left: 0,
    top: 0,
    width: 300,
    height: 620,
    transformOrigin: "0 0",
    transform,
  }),
  square: {
    borderRadius: 0,
  },
});
