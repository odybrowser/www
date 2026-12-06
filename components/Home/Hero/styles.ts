import * as stylex from "@stylexjs/stylex";
import { color, home, media } from "@/styles/tokens.stylex";

const u = home.u;

export const styles = stylex.create({
  // The copy and the windows sit on one wash, which fades into the paper below.
  hero: {
    position: "relative",
    isolation: "isolate",
    backgroundImage: `radial-gradient(ellipse at 87% 60%, #e1c7ec 0, transparent 54%), radial-gradient(ellipse at 53% 65%, #f6d5df 0, transparent 50%), linear-gradient(180deg, #f4eef8, ${color.paper})`,
    paddingBottom: { default: null, [media.phone]: 28 },
    "::after": {
      content: '""',
      position: "absolute",
      zIndex: -1,
      inset: "75% 0 0",
      backgroundImage: `linear-gradient(transparent, ${color.paper})`,
    },
  },
  nav: {
    minHeight: `max(56px, calc(5.5 * ${u}))`,
    padding: `0 ${home.edge}`,
  },
  columns: {
    display: { default: "grid", [media.phone]: "block" },
    gridTemplateColumns: "47% 47.2%",
    columnGap: "1.15%",
    alignItems: "start",
    minHeight: { default: `calc(37.5 * ${u})`, [media.phone]: 0 },
  },
});
