import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { SPACES } from "@/lib/spaces";
import { color, font } from "@/styles/tokens.stylex";
import { Recipe } from "./pages";
import { Dim, Icon, Lights, Little, Pip, place, Win } from "./Window";

const styles = stylex.create({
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

  chat: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 30px 60px -30px rgba(20, 10, 40, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.08)",
    font: `13px / 1.45 ${font.sans}`,
    color: "#333",
  },
  chatTop: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "11px 14px",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
    fontWeight: 600,
  },
  message: {
    display: "flex",
    gap: 10,
    padding: "12px 14px 0",
  },
  sender: {
    display: "block",
    fontSize: 12,
  },
  address: {
    color: "#1a73e8",
  },

  bar: {
    position: "absolute",
    left: 150,
    top: 76,
    width: 420,
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    borderRadius: 14,
    overflow: "hidden",
    boxShadow: "0 30px 70px -20px rgba(20, 10, 40, 0.6), 0 0 0 1px rgba(0, 0, 0, 0.1)",
    font: `14px / 1.2 ${font.sans}`,
    color: "#1c1b22",
  },
  typed: {
    padding: "15px 18px",
    fontSize: 17,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
  },
  caret: {
    display: "inline-block",
    width: 1.5,
    height: 19,
    backgroundColor: "#3a7af0",
    verticalAlign: "-3px",
    marginLeft: 1,
  },
  option: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    margin: "4px 6px",
    borderRadius: 9,
  },
  optionOn: {
    backgroundColor: "#ecebf3",
  },
  optionKind: {
    marginLeft: "auto",
    font: `12px ${font.sans}`,
    color: "#888",
  },
});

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

const Message = ({ from, tint, children }: { from: string; tint: string; children: ReactNode }) => (
  <div {...stylex.props(styles.message)}>
    <Icon color={tint} size="avatar">
      {from[0]}
    </Icon>
    <div>
      <b {...stylex.props(styles.sender)}>{from}</b>
      {children}
    </div>
  </div>
);

type OptionProps = { icon: string; glyph?: string; kind: string; on?: boolean; children: ReactNode };

const Option = ({ icon, glyph, kind, on, children }: OptionProps) => (
  <div {...stylex.props(styles.option, on && styles.optionOn)}>
    <Icon color={icon}>{glyph}</Icon>
    {children}
    <small {...stylex.props(styles.optionKind)}>{kind}</small>
  </div>
);

/** Drawings for feature cards, 800 × 500 each, keyed by card id. They stand in until a card has a recording. */
export const SCENES: Record<string, ReactNode> = {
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
      <div {...stylex.props(styles.chat, place.at(50, 46, 430, 330))}>
        <div {...stylex.props(styles.chatTop)}>
          <Lights /># planning
        </div>
        <Message from="Ana" tint="#5e6ad2">
          The notes from this morning are up.
        </Message>
        <Message from="João" tint="#e0533d">
          Here they are: <u {...stylex.props(styles.address)}>docs.example.com/q1-planning</u>
        </Message>
        <Message from="Ana" tint="#5e6ad2">
          Thanks, reading now.
        </Message>
      </div>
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
      <Win
        si={0}
        over={
          <>
            <Dim />
            <div {...stylex.props(styles.bar)}>
              <div {...stylex.props(styles.typed)}>
                lis
                <i {...stylex.props(styles.caret)} />
              </div>
              <Option icon="#ff7a59" kind="Switch to Tab" on>
                A long weekend in Lisbon
              </Option>
              <Option icon="#9a98a6" glyph="⌕" kind="Search">
                lisbon weather
              </Option>
              <Option icon="#f0a400" kind="History">
                Tram 28 timetable
              </Option>
            </div>
          </>
        }
      />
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
