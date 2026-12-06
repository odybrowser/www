import * as stylex from "@stylexjs/stylex";
import type { Space } from "@/lib/spaces";
import { Row } from "../Row";
import { tabs } from "../styles";

type PinnedTabsProps = { space: Space; pin: number; open?: boolean; style?: stylex.StyleXStyles };

/** The pinned tabs and the folder, with the folder's tabs when it's open. */
export function PinnedTabs({ space, pin, open, style }: PinnedTabsProps) {
  return (
    <div {...stylex.props(tabs.list, style)}>
      {space.pins.map(([title, color, letter], i) => (
        <Row key={title} title={title} color={color} letter={letter} on={i === pin} />
      ))}
      <Row chevron={open ? "▾" : "▸"} title={space.folder} />
      {open && space.inside.map(([title, color]) => <Row key={title} title={title} color={color} inside />)}
      {open && <Row chevron="▸" title="Day trips" inside />}
    </div>
  );
}
