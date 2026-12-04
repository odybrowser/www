import type { CSSProperties, ReactNode } from "react";
import { wash } from "@/lib/spaces";
import { Recipe } from "./pages";
import { Little, Pip, Win } from "./Window";

const at = (left: number, top: number, width: number, height: number): CSSProperties => ({ left, top, width, height });

/** The sidebar alone, 300 wide and enlarged to the card's 800, moved up by `y` so one part of it shows. */
const zoomed = (y: number, props: Parameters<typeof Win>[0]) => (
  <div className="scene">
    <div className="zoom" style={{ transform: `translateY(${y}px) scale(${800 / 300})` }}>
      <Win kind="solo" selected={-1} {...props} />
    </div>
  </div>
);

const onDesk = (si: number, children: ReactNode) => (
  <div className="scene" style={wash(si)}>
    <div className="wall" />
    {children}
  </div>
);

/** Drawings for feature cards, 800 × 500 each, keyed by card id. They stand in until a card has a recording. */
export const SCENES: Record<string, ReactNode> = {
  spaces: onDesk(
    1,
    <>
      <div className="abs" style={at(40, 30, 580, 390)}>
        <Win si={2} />
      </div>
      <div className="abs" style={at(110, 62, 580, 390)}>
        <Win si={1} />
      </div>
      <div className="abs" style={at(180, 94, 580, 390)}>
        <Win si={0} />
      </div>
    </>,
  ),
  themes: (
    <div className="scene" style={{ background: "var(--paper-2)" }}>
      {[0, 1, 2].map((si) => (
        <div key={si} className="abs" style={at(35 + si * 250, 40, 230, 430)}>
          <Win si={si} kind="solo" />
        </div>
      ))}
    </div>
  ),
  "hidden-sidebar": onDesk(
    0,
    <div className="abs" style={at(60, 36, 680, 428)}>
      <Win si={0} kind="bare" />
    </div>,
  ),
  pinned: zoomed(-390, { si: 0, pin: 1 }),
  favorites: zoomed(-90, { si: 0 }),
  folders: zoomed(-650, { si: 0, open: true }),
  peek: onDesk(
    0,
    <div className="abs" style={at(40, 26, 720, 448)}>
      <Win si={0} peek="shown" />
    </div>,
  ),
  "little-ody": onDesk(
    0,
    <>
      <div className="chat" style={at(50, 46, 430, 330)}>
        <div className="top">
          <span className="tl">
            <i />
            <i />
            <i />
          </span>
          # planning
        </div>
        <div className="msg">
          <span className="ic" style={{ background: "#5e6ad2" }}>
            A
          </span>
          <div>
            <b>Ana</b>The notes from this morning are up.
          </div>
        </div>
        <div className="msg">
          <span className="ic" style={{ background: "#e0533d" }}>
            J
          </span>
          <div>
            <b>João</b>Here they are: <u>docs.example.com/q1-planning</u>
          </div>
        </div>
        <div className="msg">
          <span className="ic" style={{ background: "#5e6ad2" }}>
            A
          </span>
          <div>
            <b>Ana</b>Thanks, reading now.
          </div>
        </div>
      </div>
      <Little style={at(400, 176, 340, 280)} />
    </>,
  ),
  "split-view": onDesk(
    0,
    <div className="abs" style={at(24, 30, 752, 440)}>
      <Win si={0} split={<Recipe />} />
    </div>,
  ),
  "command-bar": onDesk(
    0,
    <div className="abs" style={at(40, 26, 720, 448)}>
      <Win
        si={0}
        over={
          <>
            <div className="dim" />
            <div className="cmd" style={{ left: 150, top: 76, width: 420 }}>
              <div className="in">
                lis
                <i />
              </div>
              <div className="opt on">
                <span className="ic" style={{ background: "#ff7a59" }} />A long weekend in Lisbon
                <small>Switch to Tab</small>
              </div>
              <div className="opt">
                <span className="ic" style={{ background: "#9a98a6" }}>
                  ⌕
                </span>
                lisbon weather
                <small>Search</small>
              </div>
              <div className="opt">
                <span className="ic" style={{ background: "#f0a400" }} />
                Tram 28 timetable
                <small>History</small>
              </div>
            </div>
          </>
        }
      />
    </div>,
  ),
  "picture-in-picture": onDesk(
    0,
    <>
      <div className="abs" style={at(30, 30, 650, 400)}>
        <Win si={0} selected={1}>
          <Recipe />
        </Win>
      </div>
      <Pip style={at(480, 306, 290, 163)} />
    </>,
  ),
};
