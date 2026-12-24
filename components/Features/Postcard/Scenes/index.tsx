import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { Little } from "@/components/Little";
import { Pip } from "@/components/Pip";
import { Recipe } from "@/components/Sites";
import { Win } from "@/components/Window";
import { SPACES } from "@/lib/spaces";
import { place } from "@/styles/ui";
import { Chat } from "./Chat";
import { CommandBar } from "./CommandBar";
import { styles } from "./styles";

/** The sidebar alone, 300 wide and enlarged to the card's 800, moved up by `y` so one part of it shows. */
const zoomed = (y: number, props: Parameters<typeof Win>[0]) => (
  <div {...stylex.props(styles.scene)}>
    <div {...stylex.props(styles.zoom(`translateY(${y}px) scale(${800 / 300})`))}>
      <Win kind="solo" selected={-1} style={styles.square} {...props} />
    </div>
  </div>
);

const onDesk = (si: number, children: ReactNode) => (
  <div {...stylex.props(styles.scene)}>
    <div {...stylex.props(styles.wall(...SPACES[si].wash))} />
    {children}
  </div>
);

/** Drawings for feature cards, 800 × 500 each, keyed by card id. They stand in until a card has a recording. */
export const SCENES: Record<string, ReactNode> = {
  "tab-switcher": (
    <img
      width="800"
      height="500"
      src="/features/tab-switcher.webp"
      alt="Three recent tabs with Sailing trips selected."
    />
  ),
  spaces: onDesk(
    1,
    <>
      <div {...stylex.props(place.at(40, 30, 580, 390))}>
        <Win si={2} />
      </div>
      <div {...stylex.props(place.at(110, 62, 580, 390))}>
        <Win si={1} />
      </div>
      <div {...stylex.props(place.at(180, 94, 580, 390))}>
        <Win si={0} />
      </div>
    </>,
  ),
  themes: (
    <div {...stylex.props(styles.scene, styles.paper)}>
      {[0, 1, 2].map((si) => (
        <div key={si} {...stylex.props(place.at(35 + si * 250, 40, 230, 430))}>
          <Win si={si} kind="solo" />
        </div>
      ))}
    </div>
  ),
  "hidden-sidebar": onDesk(
    0,
    <div {...stylex.props(place.at(60, 36, 680, 428))}>
      <Win si={0} kind="bare" />
    </div>,
  ),
  pinned: zoomed(-390, { si: 0, pin: 1 }),
  favorites: zoomed(-90, { si: 0 }),
  folders: zoomed(-650, { si: 0, open: true }),
  peek: onDesk(
    0,
    <div {...stylex.props(place.at(40, 26, 720, 448))}>
      <Win si={0} peek="shown" />
    </div>,
  ),
  "little-ody": onDesk(
    0,
    <>
      <Chat style={place.at(50, 46, 430, 330)} />
      <Little style={place.at(400, 176, 340, 280)} />
    </>,
  ),
  "split-view": onDesk(
    0,
    <div {...stylex.props(place.at(24, 30, 752, 440))}>
      <Win si={0} split={<Recipe />} />
    </div>,
  ),
  "command-bar": onDesk(
    0,
    <div {...stylex.props(place.at(40, 26, 720, 448))}>
      <Win si={0} over={<CommandBar />} />
    </div>,
  ),
  "picture-in-picture": onDesk(
    0,
    <>
      <div {...stylex.props(place.at(30, 30, 650, 400))}>
        <Win si={0} selected={1}>
          <Recipe />
        </Win>
      </div>
      <Pip style={place.at(480, 306, 290, 163)} />
    </>,
  ),
};
