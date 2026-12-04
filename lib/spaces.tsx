import type { CSSProperties, ReactNode } from "react";
import { Checklist, Lecture, Weekender } from "@/components/pages";

type Tile = [letter: string, color: string];
type Pin = [title: string, color: string, letter: string];
type Tab = [title: string, color: string, sound?: boolean];

export type Space = {
  name: string;
  icon: string;
  wash: [string, string, string];
  grad: string;
  url: string;
  favs: Tile[];
  pins: Pin[];
  folder: string;
  inside: Tab[];
  tabs: Tab[];
  page: ReactNode;
};

export const SPACES: Space[] = [
  {
    name: "Personal",
    icon: "●",
    wash: ["#c9c3ff", "#ffc9dc", "#ffe2c4"],
    grad: "linear-gradient(165deg,#cfc4ff,#f9c8de 55%,#ffe0c6)",
    url: "theweekender.example/lisbon",
    favs: [
      ["M", "#e0533d"],
      ["C", "#3a7af0"],
      ["S", "#1db954"],
      ["Y", "#ff3b30"],
      ["N", "#222"],
      ["W", "#25a366"],
      ["P", "#d6336c"],
      ["R", "#ff6a1a"],
    ],
    pins: [
      ["Inbox", "#e0533d", "M"],
      ["Calendar", "#3a7af0", "C"],
      ["Notes", "#f0a400", "N"],
    ],
    folder: "Trip to Lisbon",
    inside: [
      ["Flights to Lisbon", "#3a7af0"],
      ["Hotel in Alfama", "#d6336c"],
      ["Tram 28 timetable", "#f0a400"],
    ],
    tabs: [
      ["A long weekend in Lisbon", "#ff7a59"],
      ["Lentil soup recipe", "#7bb661"],
      ["Fado live, tonight", "#e11d48", true],
    ],
    page: <Weekender />,
  },
  {
    name: "Work",
    icon: "◆",
    wash: ["#bfe8d6", "#cfe3ff", "#f4f0c8"],
    grad: "linear-gradient(165deg,#bde9d6,#c9ddff 55%,#eef0c9)",
    url: "github.com/odybrowser/ody",
    favs: [
      ["G", "#24292f"],
      ["L", "#5e6ad2"],
      ["F", "#a259ff"],
      ["S", "#4a154b"],
      ["D", "#1a73e8"],
      ["J", "#0052cc"],
      ["V", "#111"],
      ["Z", "#2d8cff"],
    ],
    pins: [
      ["Issues", "#5e6ad2", "L"],
      ["Design review", "#a259ff", "F"],
      ["Standup doc", "#1a73e8", "D"],
    ],
    folder: "Release 0.3",
    inside: [],
    tabs: [
      ["Release checklist", "#24292f"],
      ["localhost:3000", "#2f7d52"],
      ["Chromium 142 notes", "#1a73e8"],
    ],
    page: <Checklist />,
  },
  {
    name: "Study",
    icon: "▲",
    wash: ["#ffc4b8", "#ffd9a8", "#f7c6e6"],
    grad: "linear-gradient(165deg,#ffc8b6,#ffdaa8 55%,#f6c8e6)",
    url: "notes.example.edu/linear-algebra",
    favs: [
      ["K", "#14bf96"],
      ["W", "#636466"],
      ["A", "#b31b1b"],
      ["D", "#d9a600"],
      ["Q", "#2b6cb0"],
      ["M", "#0b5e8a"],
      ["O", "#333"],
      ["E", "#d14"],
    ],
    pins: [
      ["Course page", "#0b5e8a", "C"],
      ["Reading list", "#b31b1b", "R"],
      ["Flashcards", "#14bf96", "F"],
    ],
    folder: "Thesis",
    inside: [],
    tabs: [
      ["Eigenvalues, explained", "#2b6cb0"],
      ["Lecture 7 · Linear maps", "#0b5e8a"],
      ["Paper: attention", "#b31b1b"],
    ],
    page: <Lecture />,
  },
];

export const wash = (si: number) => {
  const [a, b, c] = SPACES[si].wash;
  return { "--w1": a, "--w2": b, "--w3": c } as CSSProperties;
};
