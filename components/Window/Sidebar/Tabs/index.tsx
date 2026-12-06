import * as stylex from "@stylexjs/stylex";
import type { Space } from "@/lib/spaces";
import { Row } from "../Row";
import { tabs as list } from "../styles";
import { styles } from "./styles";

type TabsProps = { tabs: Space["tabs"]; selected: number; style?: stylex.StyleXStyles };

/** The open tabs below the divider. */
export function Tabs({ tabs, selected, style }: TabsProps) {
  return (
    <>
      <div {...stylex.props(styles.line, style)} />
      <Row chevron="＋" title="New Tab" style={[styles.new, style]} />
      <div {...stylex.props(list.list, style)}>
        {tabs.map(([title, color, sound], i) => (
          <Row key={title} title={title} color={color} on={i === selected} sound={sound} />
        ))}
      </div>
    </>
  );
}
