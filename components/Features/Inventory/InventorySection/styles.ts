import * as stylex from "@stylexjs/stylex";
import { color, font, media } from "@/styles/tokens.stylex";

export const styles = stylex.create({
  section: {
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.rule,
    padding: "14px 0",
  },
  head: {
    listStyle: "none",
    cursor: "pointer",
    display: "grid",
    gridTemplateColumns: { default: "1fr 120px 60px", [media.narrow]: "1fr 70px 50px" },
    gap: 14,
    alignItems: "center",
    font: `400 20px / 1.2 ${font.serif}`,
    "::-webkit-details-marker": {
      display: "none",
    },
  },
  bar: {
    height: 6,
    gap: 1,
    display: "flex",
  },
  barPart: (flex: number) => ({
    flex,
    borderRadius: 1,
  }),
  tally: {
    font: `12px ${font.mono}`,
    color: color.ink2,
    textAlign: "right",
  },
  rows: {
    listStyle: "none",
    margin: "10px 0 0",
    padding: 0,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    padding: "7px 0",
    font: `14px / 1.35 ${font.sans}`,
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: color.rule,
  },
  note: {
    display: "block",
    font: `12px / 1.45 ${font.sans}`,
    color: color.ink2,
    marginTop: 2,
  },
});

export const fill = stylex.create({
  ok: {
    backgroundColor: color.ok,
  },
  part: {
    backgroundColor: color.part,
  },
  none: {
    backgroundColor: color.none,
  },
});
