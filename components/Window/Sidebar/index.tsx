import * as stylex from "@stylexjs/stylex";
import { Lights } from "@/components/Lights";
import { SPACES } from "@/lib/spaces";
import { Favourites } from "./Favourites";
import { PinnedTabs } from "./PinnedTabs";
import { SpaceDots } from "./SpaceDots";
import { styles } from "./styles";
import { Tabs } from "./Tabs";

export type SidebarProps = {
  si: number;
  /** Selected tab below the divider; -1 for none. */
  selected?: number;
  /** Selected pinned tab; -1 for none. */
  pin?: number;
  /** Show the folder open, with its tabs. */
  open?: boolean;
  /** Animates the sidebar's contents: `left` and `right` are moved off to that side, `in` is in place. */
  slide?: "in" | "left" | "right";
};

export function Sidebar({ si, selected = 0, pin = -1, open, slide }: SidebarProps) {
  const space = SPACES[si];
  const move = slide && [styles.slides, slide === "left" && styles.left, slide === "right" && styles.right];
  return (
    <div {...stylex.props(styles.sidebar)}>
      <Lights />
      <div {...stylex.props(styles.url, move)}>{space.url}</div>
      <Favourites favs={space.favs} style={move} />
      <PinnedTabs space={space} pin={pin} open={open} style={move} />
      <Tabs tabs={space.tabs} selected={selected} style={move} />
      <SpaceDots si={si} style={move} />
    </div>
  );
}
