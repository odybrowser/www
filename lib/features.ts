import type { Status } from "./inventory";

export type Card = { id: string; title: string; text: string; status: Status; note?: string };
export type Chapter = { id: string; name: string; title: string; cards: Card[] };

/** The headline features, written by hand. Everything else comes from the inventory. */
export const CHAPTERS: Chapter[] = [
  {
    id: "sidebar",
    name: "Spaces & the sidebar",
    title: "Your browser, organised the way Arc did it.",
    cards: [
      {
        id: "spaces",
        title: "Spaces",
        text: "Separate Spaces for work, home and anything else. Each keeps its own pinned tabs, profile and colour, and a two-finger swipe moves between them.",
        status: "ok",
      },
      {
        id: "themes",
        title: "Space themes",
        text: "Pick colours, a gradient and grain for each Space. The sidebar and the window take them on.",
        status: "ok",
      },
      {
        id: "hidden-sidebar",
        title: "Hide the sidebar",
        text: "Give the page the whole window. Move to the edge and the sidebar slides back out.",
        status: "ok",
      },
      {
        id: "pinned",
        title: "Pinned tabs",
        text: "Tabs that stay, and go back to the address you pinned when you reset them.",
        status: "ok",
      },
      { id: "favorites", title: "Favorites", text: "A profile’s top sites as icons above every Space.", status: "ok" },
      {
        id: "folders",
        title: "Folders",
        text: "Group tabs into folders, nest them, give them icons and search inside them.",
        status: "ok",
      },
    ],
  },
  {
    id: "links",
    name: "Links & windows",
    title: "Links land where you want them.",
    cards: [
      {
        id: "peek",
        title: "Peek",
        text: "Shift-click a link, or follow one from a pinned tab to another site, and it opens on top. Expand it into a tab or dismiss it.",
        status: "ok",
      },
      {
        id: "little-ody",
        title: "Little Ody",
        text: "Links from other apps open in a small window. Keep the page by moving it into a Space.",
        status: "ok",
        note: "Extensions inside it and the menu-bar launcher aren’t built yet.",
      },
      {
        id: "split-view",
        title: "Split View",
        text: "Put pages side by side, horizontally or vertically, and pin the split like a tab.",
        status: "ok",
      },
      {
        id: "air-traffic-control",
        title: "Air Traffic Control",
        text: "Rules send links from other apps to the right Space, the most recent one, or a Little window.",
        status: "ok",
      },
      {
        id: "command-bar",
        title: "Command bar",
        text: "Addresses, open tabs, history and browser actions in one box, with site-search shortcuts.",
        status: "ok",
      },
    ],
  },
  {
    id: "media",
    name: "Media",
    title: "Keep listening while you browse.",
    cards: [
      {
        id: "picture-in-picture",
        title: "Picture-in-picture",
        text: "Leave a tab with a video playing and it follows you in a floating window.",
        status: "ok",
      },
      {
        id: "mini-player",
        title: "Sidebar mini player",
        text: "Play, pause and skip whatever’s playing from the bottom of the sidebar.",
        status: "ok",
      },
    ],
  },
  {
    id: "tools",
    name: "Library & tools",
    title: "Your files, your calendar, your localhost.",
    cards: [
      {
        id: "library",
        title: "Library & downloads",
        text: "Downloads with progress, a recent-items flyout and one place for your files and captures.",
        status: "ok",
      },
      {
        id: "calendar-previews",
        title: "Calendar previews",
        text: "Hover a calendar Favorite to see your next events.",
        status: "part",
        note: "Needs a Google desktop client configured.",
      },
      {
        id: "developer-mode",
        title: "Developer Mode",
        text: "Localhost tabs get a developer toolbar and their own tab styling.",
        status: "part",
        note: "Some of Arc’s developer tools aren’t built yet.",
      },
    ],
  },
];

/** The three the home page plays; `id` is the feature's card on the features page. */
export const PREVIEWS: { id: string; name: string; title: [string, string]; text: string }[] = [
  {
    id: "spaces",
    name: "Spaces",
    title: ["One swipe to", "the weekend."],
    text: "Move from project tabs to trip plans. Each Space keeps its own tabs and colour.",
  },
  {
    id: "peek",
    name: "Peek",
    title: ["Follow a link.", "Keep your place."],
    text: "Shift-click a link to open it over the page you’re reading. Dismiss it and carry on.",
  },
  {
    id: "picture-in-picture",
    name: "Picture-in-picture",
    title: ["Change tabs.", "Keep watching."],
    text: "Switch away from a playing video. It follows you in a small floating window.",
  },
];

export const CHIP: Record<Status, string> = { ok: "✓ Works", part: "◐ In part", none: "— Not yet" };
