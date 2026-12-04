"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { wash } from "@/lib/spaces";
import { Fit } from "./Fit";
import { Concert, Recipe } from "./pages";
import { Little, Pip, Win } from "./Window";

const STEPS = [
  ["Peek", "Shift-click a link and it opens on top."],
  ["Little Ody", "Links from other apps open in a small window."],
  ["Picture-in-picture", "Leave the tab; the video comes with you."],
  ["Spaces", "Swipe to another Space, with its own tabs and colour."],
];
const STEP_MS = 4200;
/** When each step moves to its next phase, in ms from the step's start. */
const PHASES = [[300, 1400], [700, 1700], [900], [1000, 1900, 2600]];

type Target = [selector: string, dx: number, dy: number] | [x: number, y: number];

function target(step: number, phase: number): Target {
  if (step === 0) return phase === 0 ? [640, 620] : ["[data-link]", 30, 6];
  if (step === 1) return phase < 2 ? [".page", 300, 200] : [".little .top b", 40, 8];
  if (step === 2) return ["[data-tabs] .row:nth-child(2)", 60, 6];
  return phase < 2 ? ['[data-s="1"]', 8, 10] : ['[data-s="2"]', 8, 10];
}

export function Banner() {
  const [{ step, phase, run }, setState] = useState({ step: 0, phase: 0, run: 0 });
  const [still, setStill] = useState(false);
  const desk = useRef<HTMLDivElement>(null);
  const cursor = useRef<SVGSVGElement>(null);

  const go = (i: number) => setState((s) => ({ step: i, phase: 0, run: s.run + 1 }));

  useEffect(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // `run` is a dependency so that clicking the current step restarts it.
  useEffect(() => {
    if (still) {
      setState((s) => ({ ...s, phase: PHASES[step].length }));
      return;
    }
    const timers = PHASES[step].map((ms, i) => setTimeout(() => setState((s) => ({ ...s, phase: i + 1 })), ms));
    timers.push(setTimeout(() => setState((s) => ({ step: (step + 1) % 4, phase: 0, run: s.run + 1 })), STEP_MS));
    return () => timers.forEach(clearTimeout);
  }, [step, run, still]);

  useLayoutEffect(() => {
    const root = desk.current;
    const arrow = cursor.current;
    if (!root || !arrow) return;
    const t = target(step, phase);
    let [x, y] = typeof t[0] === "number" ? (t as [number, number]) : [0, 0];
    if (typeof t[0] === "string") {
      let el = root.querySelector<HTMLElement>(t[0]);
      x = t[1];
      y = t[2] ?? 0;
      while (el && el !== root) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
    }
    arrow.style.left = `${x}px`;
    arrow.style.top = `${y}px`;
  }, [step, phase]);

  const space = step === 3 ? (phase >= 3 ? 2 : phase >= 1 ? 1 : 0) : 0;
  const left = step === 2 && phase >= 1;

  return (
    <div style={wash(space)} className="banner">
      <Fit w={1120} h={700} className="desk">
        <div className="deskin" ref={desk}>
          <div className="wall" />
          <div className="menubar">
            <b>Ody</b>
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Spaces</span>
            <span>Tabs</span>
            <span>Window</span>
            <span>Help</span>
            <span className="r">
              <span>Thu 3 Dec</span>
              <span>9:41</span>
            </span>
          </div>
          <div className="mw">
            <Win
              si={space}
              selected={step === 2 ? (left ? 1 : 2) : 0}
              peek={step === 0 ? (phase >= 2 ? "shown" : "hidden") : undefined}
            >
              {step === 2 ? left ? <Recipe /> : <Concert /> : undefined}
            </Win>
          </div>
          <Little hidden={!(step === 1 && phase >= 1)} style={{ left: 750, top: 300, width: 340, height: 280 }} />
          <Pip hidden={!left} style={{ left: 800, top: 500, width: 290, height: 163 }} />
          <svg className="cursor" viewBox="0 0 22 22" ref={cursor} aria-hidden="true">
            <path
              d="M4 2 L4 18 L8.5 14 L11.5 20.5 L14 19.4 L11 13 L17 13 Z"
              fill="#111"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </Fit>
      <div className="steps">
        {STEPS.map(([title, text], i) => (
          <button type="button" key={title} className={i === step ? "on" : undefined} onClick={() => go(i)}>
            <i
              key={i === step ? run : -1}
              style={
                i < step || (i === step && still)
                  ? { width: "100%" }
                  : i === step
                    ? { animation: `fill ${STEP_MS}ms linear forwards` }
                    : undefined
              }
            />
            <b>{title}</b>
            <span>{text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
