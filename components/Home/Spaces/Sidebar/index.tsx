import * as stylex from "@stylexjs/stylex";
import { memo } from "react";
import { styles } from "./styles";

const icons = {
  sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
  map: "M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15",
  boat: "M4 17l-2-6 10-4 10 4-2 6M6 9V5h12v4M10 5V2h4v3M1 21q3 0 5-2 6 4 12 0 2 2 5 2",
  book: "M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15",
  plus: "M12 3v18M3 12h18",
  waves: "M2 6q2-3 5 0t5 0 5 0 5 0M2 12q2-3 5 0t5 0 5 0 5 0M2 18q2-3 5 0t5 0 5 0 5 0",
  beach: "M3 11a9 9 0 0 1 18 0ZM8 11q4-17 8 0m-4 0v9M6 21h12",
  work: "M3 7h18v13H3ZM8 7V4h8v3M3 12h18m-9-1v3",
  layers: "M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  calendar: "M3 5h18v16H3ZM3 10h18M8 2v5m8-5v5",
  inbox: "M2 14l4-10h12l4 10v6H2ZM2 14h6l2 3h4l2-3h6",
  bookmark: "M6 3h12v18l-6-4-6 4Z",
  pen: "M3 21l2-6L17 3q4-2 4 4L9 19ZM5 15l4 4",
  folder: "M2 5h7l3 3h10v12H2Z",
  audio: "M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4",
  plane: "M2 10l20-8-8 20-3-9ZM11 13L22 2",
  star: "M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z",
};

type Row = [keyof typeof icons, string];

export const spaces: { name: string; icon: Row[0]; pins: Row[]; tabs: Row[] }[] = [
  {
    name: "Weekend",
    icon: "sun",
    pins: [
      ["map", "Saved places"],
      ["boat", "Ferry times"],
      ["book", "Trip notes"],
    ],
    tabs: [
      ["waves", "The slow train to Fuji"],
      ["beach", "Hidden beaches"],
    ],
  },
  {
    name: "Work",
    icon: "work",
    pins: [
      ["layers", "Projects"],
      ["calendar", "Calendar"],
      ["inbox", "Inbox"],
    ],
    tabs: [
      ["book", "Q1 plan"],
      ["bookmark", "Team resources"],
    ],
  },
  {
    name: "Studio",
    icon: "pen",
    pins: [
      ["layers", "Design"],
      ["folder", "Assets"],
      ["audio", "Audio"],
    ],
    tabs: [
      ["waves", "Moodboard"],
      ["bookmark", "References"],
    ],
  },
];

function Favorites() {
  return (
    <g transform="translate(12 101)">
      {[0, 69, 138, 207].map((x) => (
        <rect key={x} x={x} width="59" height="55" rx="13" fill="white" opacity=".16" />
      ))}
      <g transform="translate(18 20)" fill="none" strokeWidth="4">
        <path d="M2 16V2" stroke="#4285f4" />
        <path d="M20 16V2" stroke="#34a853" />
        <path d="M1 2l10 7 10-7" stroke="#ea4335" />
      </g>
      <circle cx="98" cy="28" r="11" fill="#1ed760" />
      <path
        d="M91 25q8-3 14 1m-13 3q6-2 12 1m-11 3q5-1.5 10 .5"
        fill="none"
        stroke="#147765"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="155" y="20" width="24" height="17" rx="5" fill="#ff0033" />
      <path d="M165 24l7 4-7 4Z" fill="white" />
      <circle cx="236" cy="28" r="11" fill="white" />
      <image href="/spaces/github.svg" x="225" y="17" width="22" height="22" />
    </g>
  );
}

export const Sidebar = memo(function Sidebar({ space }: { space: (typeof spaces)[number] }) {
  const rows: Row[] = [[space.icon, space.name], ...space.pins, ["plus", "New Tab"], ...space.tabs];
  return (
    <svg viewBox="0 0 290 610" aria-hidden="true" {...stylex.props(styles.sidebar)}>
      <circle cx="24" cy="23" r="7" fill="#ff7669" />
      <circle cx="48" cy="23" r="7" fill="#ffcd68" />
      <circle cx="72" cy="23" r="7" fill="#55cc84" />
      <g stroke="currentColor" fill="none" opacity=".82" strokeWidth="1.6">
        <rect x="95" y="16" width="20" height="14" rx="3" />
        <path d="M102 16v14M193 23h-15l6-6m-6 6 6 6m28-6h15l-6-6m6 6-6 6m47-9a8 8 0 1 0 0 6m0-12v6h-6" />
      </g>
      <rect x="12" y="50" width="266" height="40" rx="12" fill="white" opacity=".14" />
      <text x="23" y="76" fontWeight="600" opacity=".92">
        odybrowser.com
      </text>
      <Favorites />
      <path d="M20 365H270" stroke="currentColor" opacity=".22" />
      <rect x="12" y="419" width="266" height="42" rx="12" fill="white" opacity=".21" />
      {rows.map(([icon, label], i) => (
        <g key={label} transform={`translate(22 ${i * 45 + 186 + (i >= 4 ? 19 : 0)})`} opacity={i === 4 ? 0.77 : 1}>
          <path
            d={icons[icon]}
            transform="scale(.82)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <text x="31" y="16" fontWeight={i === 0 || i === 5 ? 600 : 480}>
            {label}
          </text>
        </g>
      ))}
      {(["inbox", "sun", "plane", "star", "work", "plus"] as const).map((icon, i) => (
        <path
          key={icon}
          d={icons[icon]}
          transform={`translate(${17 + 47 * i} 563)`}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="none"
          opacity={icon === space.icon || i === 5 ? 1 : 0.6}
        />
      ))}
    </svg>
  );
});
