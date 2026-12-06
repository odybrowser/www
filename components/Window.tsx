import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { SPACES } from "@/lib/spaces";
import { font, media } from "@/styles/tokens.stylex";
import { Bakery, Notes, Stage } from "./pages";

// The drawn Ody window and the things that float over it.
const styles = stylex.create({
  win: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "230px 1fr",
    padding: "8px 8px 8px 0",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow:
      "0 40px 80px -30px rgba(30, 20, 60, 0.55), 0 0 0 1px rgba(0, 0, 0, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.3)",
    height: "100%",
    font: `13px / 1.2 ${font.sans}`,
    color: "rgba(20, 18, 30, 0.86)",
  },
  bare: {
    gridTemplateColumns: "1fr",
    paddingLeft: 8,
  },
  solo: {
    gridTemplateColumns: "1fr",
    padding: "8px 0",
  },
  fill: (backgroundImage: string) => ({ backgroundImage }),

  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: 9,
    padding: "6px 10px 4px 12px",
    minWidth: 0,
  },
  slides: {
    transition: { default: "transform 0.7s cubic-bezier(0.3, 0.7, 0.2, 1)", [media.calm]: "none" },
  },
  left: {
    transform: "translateX(-70px)",
  },
  right: {
    transform: "translateX(70px)",
  },
  lights: {
    display: "flex",
    gap: 7,
    padding: "4px 2px 2px",
  },
  light: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    boxShadow: "inset 0 0 0 0.5px rgba(0, 0, 0, 0.15)",
  },
  lightSmall: {
    width: 10,
    height: 10,
  },
  red: {
    backgroundColor: "#ff5f57",
  },
  amber: {
    backgroundColor: "#febc2e",
  },
  green: {
    backgroundColor: "#28c840",
  },
  url: {
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    borderRadius: 9,
    padding: "9px 11px",
    color: "rgba(20, 18, 30, 0.6)",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  favs: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 6,
  },
  fav: {
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    display: "grid",
    placeItems: "center",
  },
  icon: {
    display: "inline-grid",
    placeItems: "center",
    width: 16,
    height: 16,
    borderRadius: 4,
    flex: "none",
    color: "#fff",
    font: `700 10px / 1 ${font.sans}`,
  },
  iconTile: {
    width: 19,
    height: 19,
    borderRadius: 5,
    fontSize: 11,
  },
  iconAvatar: {
    width: 28,
    height: 28,
    borderRadius: 8,
    fontSize: 13,
  },
  tint: (backgroundColor: string) => ({ backgroundColor }),
  row: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    padding: "7px 8px",
    borderRadius: 8,
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  rowOn: {
    backgroundColor: "rgba(255, 255, 255, 0.78)",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
  },
  rowNew: {
    color: "rgba(20, 18, 30, 0.55)",
  },
  rowInside: {
    marginLeft: 16,
  },
  rowEnd: {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  chevron: {
    width: 16,
    textAlign: "center",
    color: "rgba(20, 18, 30, 0.5)",
    fontSize: 12,
  },
  sound: {
    marginLeft: "auto",
    fontSize: 11,
    opacity: 0.6,
  },
  tabs: {
    display: "flex",
    flexDirection: "column",
    gap: 1,
  },
  line: {
    height: 1,
    backgroundColor: "rgba(20, 18, 30, 0.12)",
    margin: "2px 8px",
  },
  spaces: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "center",
    gap: 12,
    padding: "8px 0 4px",
  },
  space: {
    fontStyle: "normal",
    fontSize: 12,
    color: "rgba(20, 18, 30, 0.35)",
    width: 22,
    height: 22,
    display: "grid",
    placeItems: "center",
    borderRadius: 6,
  },
  spaceOn: {
    color: "rgba(20, 18, 30, 0.9)",
    backgroundColor: "rgba(255, 255, 255, 0.45)",
  },

  pages: {
    display: "grid",
    gridAutoFlow: "column",
    gridAutoColumns: "1fr",
    gap: 6,
    minWidth: 0,
    minHeight: 0,
  },
  page: {
    position: "relative",
    backgroundColor: "#fff",
    borderRadius: 9,
    overflow: "hidden",
    boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.05), 0 2px 10px rgba(0, 0, 0, 0.08)",
    color: "#1c1b22",
    minWidth: 0,
  },

  hidden: {
    opacity: 0,
    pointerEvents: "none",
  },
  dim: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(20, 18, 30, 0.3)",
    transition: { default: "opacity 0.4s", [media.calm]: "none" },
  },
  peek: {
    position: "absolute",
    inset: "30px 46px 0",
    backgroundColor: "#fff",
    borderRadius: "12px 12px 0 0",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.35)",
    overflow: "hidden",
    transition: { default: "opacity 0.4s, transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.1)", [media.calm]: "none" },
  },
  peekHidden: {
    transform: "scale(0.94) translateY(20px)",
  },
  peekBar: {
    display: "flex",
    gap: 6,
    padding: "10px 12px 0",
  },
  peekButton: {
    fontStyle: "normal",
    width: 24,
    height: 24,
    borderRadius: 7,
    backgroundColor: "#f1f0f4",
    display: "grid",
    placeItems: "center",
    fontSize: 12,
    color: "#555",
  },

  little: {
    position: "absolute",
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
    boxShadow: "0 30px 60px -20px rgba(20, 10, 40, 0.55), 0 0 0 1px rgba(0, 0, 0, 0.1)",
    transition: { default: "opacity 0.5s, transform 0.6s cubic-bezier(0.2, 0.9, 0.3, 1)", [media.calm]: "none" },
  },
  littleHidden: {
    transform: "translateX(60px)",
  },
  littleTop: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "9px 12px",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
    font: `12px ${font.sans}`,
    color: "#666",
  },
  littleOpen: {
    marginLeft: "auto",
    font: `600 11px ${font.sans}`,
    color: "#333",
    backgroundColor: "#f1f0f4",
    padding: "6px 9px",
    borderRadius: 7,
  },

  pip: {
    position: "absolute",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 30px 60px -20px rgba(20, 10, 40, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.1)",
    color: "#fff",
    transition: { default: "opacity 0.5s, transform 0.6s cubic-bezier(0.2, 0.9, 0.3, 1)", [media.calm]: "none" },
  },
  pipHidden: {
    transform: "scale(0.6)",
  },
  pipLive: {
    position: "absolute",
    top: 10,
    left: 10,
    font: `700 10px ${font.sans}`,
    backgroundColor: "#e11d48",
    padding: "3px 6px",
    borderRadius: 4,
    letterSpacing: "0.04em",
  },
  pipMeta: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 10,
    font: `600 11px ${font.sans}`,
    textShadow: "0 1px 3px rgba(0, 0, 0, 0.5)",
  },
  pipProgress: {
    display: "block",
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255, 255, 255, 0.35)",
    marginTop: 7,
    position: "relative",
    "::before": {
      content: '""',
      position: "absolute",
      inset: "0 68% 0 0",
      backgroundColor: "#fff",
      borderRadius: 2,
    },
  },
});

/** Places something on a drawing's canvas. */
export const place = stylex.create({
  at: (left: number, top: number, width: number, height: number) => ({
    position: "absolute",
    left,
    top,
    width,
    height,
  }),
});

export function Lights({ small }: { small?: boolean }) {
  return (
    <span {...stylex.props(styles.lights)}>
      {[styles.red, styles.amber, styles.green].map((colour, i) => (
        <i key={i} {...stylex.props(styles.light, small && styles.lightSmall, colour)} />
      ))}
    </span>
  );
}

/** A site's icon: a coloured square with a letter. `tile` and `avatar` are the larger sizes. */
export function Icon({ color, size, children }: { color: string; size?: "tile" | "avatar"; children?: ReactNode }) {
  return (
    <span
      {...stylex.props(
        styles.icon,
        size === "tile" && styles.iconTile,
        size === "avatar" && styles.iconAvatar,
        styles.tint(color),
      )}
    >
      {children}
    </span>
  );
}

type RowProps = {
  title: string;
  color: string;
  letter?: string;
  on?: boolean;
  sound?: boolean;
  inside?: boolean;
};

function Row({ title, color, letter, on, sound, inside }: RowProps) {
  return (
    <div {...stylex.props(styles.row, on && styles.rowOn, inside && styles.rowInside)}>
      <Icon color={color}>{letter}</Icon>
      <span {...stylex.props(!sound && styles.rowEnd)}>{title}</span>
      {sound && <span {...stylex.props(styles.rowEnd, styles.sound)}>♪</span>}
    </div>
  );
}

type SidebarProps = {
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

function Sidebar({ si, selected = 0, pin = -1, open, slide }: SidebarProps) {
  const s = SPACES[si];
  const move = slide && [styles.slides, slide === "left" && styles.left, slide === "right" && styles.right];
  return (
    <div {...stylex.props(styles.sidebar)}>
      <Lights />
      <div {...stylex.props(styles.url, move)}>{s.url}</div>
      <div {...stylex.props(styles.favs, move)}>
        {s.favs.map(([letter, color]) => (
          <b key={letter} {...stylex.props(styles.fav)}>
            <Icon color={color} size="tile">
              {letter}
            </Icon>
          </b>
        ))}
      </div>
      <div {...stylex.props(styles.tabs, move)}>
        {s.pins.map(([title, color, letter], i) => (
          <Row key={title} title={title} color={color} letter={letter} on={i === pin} />
        ))}
        <div {...stylex.props(styles.row)}>
          <span {...stylex.props(styles.chevron)}>{open ? "▾" : "▸"}</span>
          <span {...stylex.props(styles.rowEnd)}>{s.folder}</span>
        </div>
        {open && s.inside.map(([title, color]) => <Row key={title} title={title} color={color} inside />)}
        {open && (
          <div {...stylex.props(styles.row, styles.rowInside)}>
            <span {...stylex.props(styles.chevron)}>▸</span>
            <span {...stylex.props(styles.rowEnd)}>Day trips</span>
          </div>
        )}
      </div>
      <div {...stylex.props(styles.line, move)} />
      <div {...stylex.props(styles.row, styles.rowNew, move)}>
        <span {...stylex.props(styles.chevron)}>＋</span>
        <span {...stylex.props(styles.rowEnd)}>New Tab</span>
      </div>
      <div {...stylex.props(styles.tabs, move)}>
        {s.tabs.map(([title, color, sound], i) => (
          <Row key={title} title={title} color={color} on={i === selected} sound={sound} />
        ))}
      </div>
      <div {...stylex.props(styles.spaces, move)}>
        {SPACES.map((space, i) => (
          <i key={space.name} {...stylex.props(styles.space, i === si && styles.spaceOn)}>
            {space.icon}
          </i>
        ))}
      </div>
    </div>
  );
}

type WinProps = SidebarProps & {
  /** `bare` hides the sidebar; `solo` shows only the sidebar. */
  kind?: "bare" | "solo";
  /** The page; the Space's own page when left out. */
  children?: ReactNode;
  /** A second page beside the first, as a Split View. */
  split?: ReactNode;
  peek?: "hidden" | "shown";
  /** Something laid over the whole window. */
  over?: ReactNode;
  style?: stylex.StyleXStyles;
};

export function Win({ kind, children, split, peek, over, style, ...sidebar }: WinProps) {
  const s = SPACES[sidebar.si];
  return (
    <div
      {...stylex.props(
        styles.win,
        kind === "bare" && styles.bare,
        kind === "solo" && styles.solo,
        styles.fill(s.grad),
        style,
      )}
    >
      {kind !== "bare" && <Sidebar {...sidebar} />}
      {kind !== "solo" && (
        <div {...stylex.props(styles.pages)}>
          <div {...stylex.props(styles.page)}>
            {children ?? s.page}
            {peek && <Peek hidden={peek === "hidden"} />}
          </div>
          {split && <div {...stylex.props(styles.page)}>{split}</div>}
        </div>
      )}
      {over}
    </div>
  );
}

export function Dim({ hidden }: { hidden?: boolean }) {
  return <div {...stylex.props(styles.dim, hidden && styles.hidden)} />;
}

function Peek({ hidden }: { hidden: boolean }) {
  return (
    <>
      <Dim hidden={hidden} />
      <div {...stylex.props(styles.peek, hidden && styles.hidden, hidden && styles.peekHidden)}>
        <div {...stylex.props(styles.peekBar)}>
          <i {...stylex.props(styles.peekButton)}>⤢</i>
          <i {...stylex.props(styles.peekButton)}>✕</i>
        </div>
        <Bakery />
      </div>
    </>
  );
}

type Floating = { hidden?: boolean; style: stylex.StyleXStyles };

export function Little({ hidden, style }: Floating) {
  return (
    <div {...stylex.props(styles.little, hidden && styles.hidden, hidden && styles.littleHidden, style)}>
      <div {...stylex.props(styles.littleTop)}>
        <Lights small />
        docs.example.com<b {...stylex.props(styles.littleOpen)}>Open in Personal ↗</b>
      </div>
      <Notes />
    </div>
  );
}

export function Pip({ hidden, style }: Floating) {
  return (
    <div {...stylex.props(styles.pip, hidden && styles.hidden, hidden && styles.pipHidden, style)}>
      <Stage />
      <span {...stylex.props(styles.pipLive)}>LIVE</span>
      <div {...stylex.props(styles.pipMeta)}>
        Fado live, tonight
        <i {...stylex.props(styles.pipProgress)} />
      </div>
    </div>
  );
}
