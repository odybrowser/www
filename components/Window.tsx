import type { CSSProperties, ReactNode } from "react";
import { SPACES } from "@/lib/spaces";
import { Bakery, Notes, Stage } from "./pages";

function Row(p: { title: string; color: string; letter?: string; on?: boolean; sound?: boolean; cls?: string }) {
  return (
    <div className={`row${p.on ? " on" : ""}${p.cls ? ` ${p.cls}` : ""}`}>
      <span className="ic" style={{ background: p.color }}>
        {p.letter}
      </span>
      <span>{p.title}</span>
      {p.sound && <span className="snd">♪</span>}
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
};

export function Sidebar({ si, selected = 0, pin = -1, open }: SidebarProps) {
  const s = SPACES[si];
  return (
    <div className="sb">
      <div className="tl">
        <i />
        <i />
        <i />
      </div>
      <div className="url">{s.url}</div>
      <div className="favs">
        {s.favs.map(([letter, color]) => (
          <b key={letter}>
            <span className="ic" style={{ background: color }}>
              {letter}
            </span>
          </b>
        ))}
      </div>
      <div className="pins">
        {s.pins.map(([title, color, letter], i) => (
          <Row key={title} title={title} color={color} letter={letter} on={i === pin} />
        ))}
        <div className="row">
          <span className="chev">{open ? "▾" : "▸"}</span>
          <span>{s.folder}</span>
        </div>
        {open && s.inside.map(([title, color]) => <Row key={title} title={title} color={color} cls="in" />)}
        {open && (
          <div className="row in">
            <span className="chev">▸</span>
            <span>Day trips</span>
          </div>
        )}
      </div>
      <div className="sline" />
      <div className="row new">
        <span className="chev">＋</span>
        <span>New Tab</span>
      </div>
      <div className="pins" data-tabs>
        {s.tabs.map(([title, color, sound], i) => (
          <Row key={title} title={title} color={color} on={i === selected} sound={sound} />
        ))}
      </div>
      <div className="sp">
        {SPACES.map((x, i) => (
          <i key={x.name} className={i === si ? "on" : undefined} data-s={i}>
            {x.icon}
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
  style?: CSSProperties;
};

export function Win({ kind, children, split, peek, over, style, ...sidebar }: WinProps) {
  const s = SPACES[sidebar.si];
  return (
    <div className={kind ? `win ${kind}` : "win"} style={{ background: s.grad, ...style }}>
      {kind !== "bare" && <Sidebar {...sidebar} />}
      {kind !== "solo" && (
        <div className="pages">
          <div className="page">
            {children ?? s.page}
            {peek && <Peek hidden={peek === "hidden"} />}
          </div>
          {split && <div className="page">{split}</div>}
        </div>
      )}
      {over}
    </div>
  );
}

function Peek({ hidden }: { hidden: boolean }) {
  const hide = hidden ? " hide" : "";
  return (
    <>
      <div className={`dim${hide}`} />
      <div className={`peek${hide}`}>
        <div className="bar">
          <i>⤢</i>
          <i>✕</i>
        </div>
        <Bakery />
      </div>
    </>
  );
}

export function Little({ hidden, style }: { hidden?: boolean; style: CSSProperties }) {
  return (
    <div className={hidden ? "little hide" : "little"} style={style}>
      <div className="top">
        <span className="tl">
          <i />
          <i />
          <i />
        </span>
        docs.example.com<b>Open in Personal ↗</b>
      </div>
      <Notes />
    </div>
  );
}

export function Pip({ hidden, style }: { hidden?: boolean; style: CSSProperties }) {
  return (
    <div className={hidden ? "pip hide" : "pip"} style={style}>
      <Stage />
      <span className="live">LIVE</span>
      <div className="meta">
        Fado live, tonight
        <i />
      </div>
    </div>
  );
}
