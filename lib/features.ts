export type Detail = { id: string; title: string; text?: string; film?: string; image?: string };

/** Extra copy and existing feature anchors, keyed by the inventory's feature names. */
export const DETAILS: Partial<Record<string, Detail>> = {
  "Recent-tab switcher": {
    id: "tab-switcher",
    image: "/features/tab-switcher.webp",
    title: "Recent-tab switcher",
    text: "Press Control-Tab to go back to your last tab. Hold Control and tap Tab to cycle through recent tabs.",
  },
  "Search and switch to open tabs": {
    id: "open-tabs",
    title: "Find an open tab",
    text: "Press ⌘T, type the title and choose Switch to Tab.",
    image: "/features/command-bar.webp",
  },
  "Google Mail previews and Favorite unread badge": {
    id: "gmail",
    title: "Gmail previews",
    text: "Hover over a Gmail Favorite to see unread mail.",
    image: "/features/gmail.webp",
  },
  "Folder search": {
    id: "folder-search",
    title: "Search a folder",
    text: "Hover over a collapsed folder and type a title or URL.",
    image: "/features/folder-search.webp",
  },
  "Switch Spaces by gesture or keyboard": {
    id: "switch-spaces",
    title: "Switch Spaces",
    text: "Swipe with two fingers on the sidebar to switch Spaces.",
    film: "spaces",
    image: "/hero/weekend.webp",
  },
  "Pinned tabs": {
    id: "pinned",
    title: "Pinned tabs",
    text: "Tabs that stay, and go back to the address you pinned when you reset them.",
  },
  Favorites: { id: "favorites", title: "Favorites", text: "A profile’s top sites as icons above every Space." },
  "Folders and nested folders": {
    id: "folders",
    title: "Folders",
    text: "Group tabs into folders, nest them, give them icons and search inside them.",
  },
  "Create, rename, reorder and delete Spaces": {
    id: "spaces",
    title: "Spaces",
    text: "Separate Spaces for work, home and anything else. Each keeps its own pinned tabs, profile and colour, and a two-finger swipe moves between them.",
  },
  "Space colors, gradients, texture and appearance": {
    id: "themes",
    image: "/features/space-theme.webp",
    title: "Space themes",
    text: "Pick colours, a gradient and grain for each Space. The sidebar and the window take them on.",
  },
  "Separate browsing profiles": {
    id: "profiles",
    title: "Profiles",
    text: "Use separate browsing profiles and assign them to Spaces.",
  },
  "Hide/reveal and resize the sidebar": {
    id: "hidden-sidebar",
    title: "Hide, reveal and resize the sidebar",
    text: "Give the page the whole window. Move to the edge and the sidebar slides back out.",
  },
  "Peek interactive webpage overlay": {
    id: "peek",
    title: "Peek",
    text: "Shift-click a link, or follow one from a pinned tab to another site, and it opens on top. Expand it into a tab or dismiss it.",
    film: "milos/peek",
  },
  "Little Arc / quick browsing window": {
    id: "little-ody",
    image: "/features/little-ody.webp",
    title: "Little Ody",
    text: "Links from other apps open in a small window. Keep the page by moving it into a Space.",
  },
  "Multiple pages in a Split View": {
    id: "split-view",
    title: "Split View",
    text: "Put pages side by side, horizontally or vertically, and pin the split like a tab.",
    film: "milos/split-view",
  },
  "Air Traffic Control / URL-routing rules": {
    id: "air-traffic-control",
    title: "Air Traffic Control",
    text: "Rules send links from other apps to the right Space, the most recent one, or a Little window.",
  },
  "Command bar for addresses and web searches": {
    id: "command-bar",
    title: "Command bar",
    text: "Addresses, open tabs, history and browser actions in one box, with site-search shortcuts.",
  },
  "Picture-in-Picture / automatic video mini-player": {
    id: "picture-in-picture",
    title: "Picture-in-Picture",
    text: "Keep watching a video when you switch tabs.",
    film: "milos/picture-in-picture",
  },
  "Sidebar audio player and media controls": {
    id: "mini-player",
    film: "mini-player",
    title: "Sidebar mini player",
    text: "Play, pause and skip whatever’s playing from the bottom of the sidebar.",
  },
  Library: {
    id: "library",
    title: "Library",
    text: "Downloads with progress, a recent-items flyout and one place for your files and captures.",
  },
  "Google Calendar hover previews": {
    id: "calendar-previews",
    title: "Google Calendar previews",
    text: "Hover a calendar Favorite to see your next events.",
  },
  "Arc Developer Mode tabs": {
    id: "developer-mode",
    title: "Developer Mode",
    text: "Localhost tabs get a developer toolbar and their own tab styling.",
  },
  "Enable/disable automatic Picture-in-Picture": {
    id: "automatic-pip",
    title: "Automatic Picture-in-Picture",
    text: "Choose whether a playing video follows you when you switch tabs.",
  },
  "Automatically show Google Meet Picture-in-Picture": { id: "meet-pip", title: "Google Meet Picture-in-Picture" },
};

/** The three the home page plays; `id` is the feature's card on the features page. */
export const PREVIEWS: { id: string; name: string; title: [string, string]; text: string }[] = [
  {
    id: "split-view",
    name: "Split View",
    title: ["Side", "by side."],
    text: "Drag a tab to the edge of the window to open Split View.",
  },
  {
    id: "peek",
    name: "Peek",
    title: ["Take a", "Peek."],
    text: "Shift-click a link to preview it without losing your place.",
  },
  {
    id: "picture-in-picture",
    name: "Picture-in-picture",
    title: ["Keep", "watching."],
    text: "Picture-in-picture keeps your video in view when you switch tabs.",
  },
];
