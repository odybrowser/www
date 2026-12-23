import * as stylex from "@stylexjs/stylex";
import { media } from "@/styles/tokens.stylex";

const hover = "@media (hover: hover) and (min-width: 561px) and (prefers-reduced-motion: no-preference)";
const small = "@media (max-width: 560px)";
export const styles = stylex.create({
  demo: {
    width: { default: "51.4vw", [media.stacked]: "min(100%, 660px)" },
    containerType: "inline-size",
    position: "relative",
    display: "flex",
    alignItems: "center",
    isolation: "isolate",
    userSelect: "none",
    WebkitUserSelect: "none",
  },
  stack: {
    position: "relative",
    width: { default: "67.4%", [small]: "57%" },
    height: { default: "82.5cqw", [small]: "92cqw" },
    touchAction: "pan-y pinch-zoom",
  },
  card: {
    position: "absolute",
    top: 0,
    right: 0,
    height: "100%",
    aspectRatio: "29 / 61",
    padding: 0,
    borderWidth: 0,
    borderRadius: "2.6cqw",
    boxShadow: "0 0.5cqw 1.1cqw #24234117, 0 2.2cqw 4cqw -0.7cqw #2d1c3036, inset 0 1px #ffffff57",
    cursor: "pointer",
    zIndex: 3,
    transformOrigin: "left center",
    transition: { default: "transform 420ms cubic-bezier(.22,.86,.32,1)", [media.calm]: "none" },
    ":active": { cursor: "grabbing" },
  },
  middle: {
    zIndex: 2,
    transform: { default: "translateX(-40%) scale(.91)", [small]: "translateX(-16%) scale(.91)" },
    [hover]: { ":hover": { transform: "translateX(-42%) scale(.91)" } },
  },
  back: {
    zIndex: 1,
    transform: { default: "translateX(-72%) scale(.82)", [small]: "translateX(-30%) scale(.82)" },
    [hover]: { ":hover": { transform: "translateX(-74%) scale(.82)" } },
  },
  tint: (backgroundImage: string, color: string) => ({ backgroundImage, color }),
  grain: {
    "::after": {
      content: '""',
      position: "absolute",
      inset: 0,
      borderRadius: "inherit",
      backgroundImage: "url(/spaces/grain.svg)",
      opacity: 0.2,
      pointerEvents: "none",
    },
  },
});
