import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState } from "react";
import { styles } from "./styles";

function measure(section: HTMLElement) {
  const { left, top, width, height } = section.getBoundingClientRect();
  const stops = Array.from(section.querySelectorAll("button"), (button) => {
    const rect = button.getBoundingClientRect();
    return { x: rect.left - left + rect.width / 2, y: rect.top - top + rect.height / 2, r: rect.width / 2 + 6 };
  });
  const [first, peek, last] = stops;
  const stacked = peek.x < first.x;
  const unit = stacked ? Math.min(width, 690) / 390 : width / 1440;

  if (!stacked) {
    const [a, b, c] = stops.map(({ x, y, r }) => ({ x, y: y - r }));
    const path = `M${a.x} ${a.y}
      C${a.x + 92 * unit} ${14 * unit} ${b.x - 130 * unit} ${b.y} ${b.x} ${b.y}
      C${b.x + 72 * unit} ${b.y} ${b.x + 116 * unit} ${82 * unit} ${b.x + 296 * unit} ${82 * unit}
      Q${c.x - 60 * unit} ${82 * unit} ${c.x} ${c.y}`;
    return { path, dots: [a, b, c], stacked, width, height, unit };
  }

  function leg(start: typeof first, end: typeof last, direction: number) {
    const edge = width / 2 + direction * 178 * unit;
    const turn = end.y - 66 * unit;
    const from = { x: start.x, y: start.y + start.r };
    const to = { x: end.x, y: end.y - end.r };
    return {
      from,
      to,
      path: `M${from.x} ${from.y}
        C${edge} ${from.y + 49 * unit} ${edge} ${from.y + 84 * unit} ${edge} ${turn - 70 * unit}
        Q${edge} ${turn} ${edge - direction * 70 * unit} ${turn}
        C${width / 2} ${turn} ${to.x} ${turn - 6 * unit} ${to.x} ${to.y}`,
    };
  }
  const out = leg(first, peek, 1);
  const back = leg(peek, last, -1);
  return { path: out.path + back.path, dots: [out.from, out.to, back.from, back.to], stacked, width, height, unit };
}

function Coast() {
  return (
    <g fill="light-dark(#84c8ec, #315982)">
      <path d="M0 0 12 4 19 4 23 7 32 9 40 14 54 15 64 21 81 24 94 28 69 29 60 32 48 32 35 36 27 36 21 40 12 40 0 45Z" />
      <path fill="light-dark(#56b4de, #163a6e)" d="M0 28 17 25 33 29 50 29 33 34 19 34 11 39 0 39Z" />
      <path
        fill="light-dark(#fffdf5, #b1c9e5)"
        d="M0 14h9v5h2v-2h7v6h3v-4q3-6 6 0v4h4v-2h8v5h5v-2h5v4h-13v-2h-15v2H10v-4H0Z"
      />
      <path fill="light-dark(#3687c0, #ffca71)" d="M4 19h2v3H4zm9 2h2v4h-2zm10 1h2v4h-2zm10 1h2v2h-2z" />
      <path stroke="light-dark(#84c8ec, #315982)" fill="none" d="M4 47h8m4-4h11m16-7h16m6-4h9" />
    </g>
  );
}

function Waves() {
  return (
    <path
      d="M0 0q5-3 10 0t10 0m6-3q5-3 10 0t10 0M11 6q5-3 10 0t10 0"
      fill="none"
      stroke="light-dark(#3687c0, #ffca71)"
      strokeWidth="1.2"
    />
  );
}

export function SailingRoute() {
  const canvas = useRef<SVGSVGElement>(null);
  const route = useRef<SVGPathElement>(null);
  const boat = useRef<SVGGElement>(null);
  const [layout, setLayout] = useState<ReturnType<typeof measure>>();

  useEffect(() => {
    const section = canvas.current?.parentElement;
    if (!section) return;
    const observer = new ResizeObserver(() => setLayout(measure(section)));
    observer.observe(section);
    for (const element of section.querySelectorAll("article, h2")) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const line = route.current;
    const sail = boat.current;
    if (!line || !sail || !layout) return;
    const { stacked, unit, dots } = layout;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const length = line.getTotalLength();

    const position = () => {
      const { top, bottom, height } = line.getBoundingClientRect();
      if (!motion.matches && (top > innerHeight || bottom < 0)) return;
      const travel = (innerHeight * 0.83 - top) / (height + innerHeight * (stacked ? 0.63 : 0.86));
      const progress = motion.matches ? 0.38 : Math.max(0.06, Math.min(0.94, travel));
      const { x, y } = line.getPointAtLength(length * progress);
      const distance = Math.min(...dots.map((dot) => Math.hypot(x - dot.x, y - dot.y)));
      const scale = stacked ? Math.min(unit * 0.56, distance / 76) : unit * 0.9;
      sail.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`);
    };

    const updateMotion = () => {
      if (motion.matches) window.removeEventListener("scroll", position);
      else window.addEventListener("scroll", position, { passive: true });
      position();
    };
    updateMotion();
    motion.addEventListener("change", updateMotion);
    window.addEventListener("resize", position);
    return () => {
      window.removeEventListener("scroll", position);
      window.removeEventListener("resize", position);
      motion.removeEventListener("change", updateMotion);
    };
  }, [layout]);

  return (
    <svg ref={canvas} aria-hidden="true" {...stylex.props(styles.route)}>
      {layout && <Scenery {...layout} />}
      <path
        ref={route}
        d={layout?.path}
        stroke="light-dark(#095bb6, #96d0ff)"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        fill="none"
      />
      {layout?.dots.map(({ x, y }) => (
        <circle
          key={`${y}:${x}`}
          cx={x}
          cy={y}
          r="3.8"
          stroke="light-dark(#fffcf6, #061c39)"
          strokeWidth="1.5"
          fill="light-dark(#ff6237, #ffab57)"
        />
      ))}
      <g ref={boat} transform="scale(0)">
        <path d="M-25 0H26L16 7H-15Z" fill="light-dark(#043769, #598ac3)" />
        <path d="M-22 -3 6 -68 5 -3Z" fill="#f9e7c6" />
        <path d="M-22 -3 6 -68 -16 -3Z" fill="#fff5df" />
        <path d="M-15 -4 6 -66 -11 -4Z" fill="#ef6829" />
        <path d="M7 -49 20 -3 7 -5Z" fill="#ffecca" />
        <path d="m7 -17 10 3 2 7-12-3Z" fill="#f47d23" />
        <path d="M-18 13q6-3 12 0t12 0t12 0" stroke="light-dark(#338dc5, #92d3ff)" strokeWidth="1.5" fill="none" />
      </g>
    </svg>
  );
}

function Scenery({ width, height, unit, stacked, dots }: ReturnType<typeof measure>) {
  const w = width / unit;
  const h = height / unit;
  return (
    <g transform={`scale(${unit})`}>
      <g transform={`translate(0 6) scale(${stacked ? 1 : 1.7})`}>
        <Coast />
      </g>
      <g transform={`translate(${w} ${h - (stacked ? 49 : 92)}) scale(${stacked ? "-1 1" : "-1.8 1.8"})`}>
        <Coast />
      </g>
      <g transform={`translate(${w - (stacked ? 95 : 160)} 22)`} fill="light-dark(#094a8c, #85b7e3)">
        <path d="M0 4Q7 3 13 7Q17 3 27 4Q17 5 13 10Q8 5 0 4M36 -6Q43 -7 47 -3Q52 -7 60 -6Q51 -5 47 0Q43 -5 36 -6" />
      </g>
      {stacked && (
        <g transform={`translate(${w - 65} ${dots[1].y / unit - 22})`}>
          <path
            fill="light-dark(#92cfee, #37648c)"
            d="M0 16 10 10 14 5 22 3 29-4 42-7 50-6 65-16V16H46L49 8 46 4 39 3 32 7 25 16Z"
          />
          <path fill="light-dark(#69b7e3, #244d7d)" d="M27 16 32 7 39 3 45 4 37 8 34 16Zm27 0 7-10 4-2v12Z" />
        </g>
      )}
      <g transform={`translate(${stacked ? w / 2 - 160 : w * 0.21} ${stacked ? dots[1].y / unit - 38 : h - 98})`}>
        <Waves />
      </g>
      <g transform={`translate(${stacked ? w / 2 + 112 : w * 0.74} ${stacked ? dots[3].y / unit - 38 : h - 105})`}>
        <Waves />
      </g>
    </g>
  );
}
