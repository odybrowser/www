import type { Row } from "@/lib/inventory";
import type { IconName } from "./Icon";

type Action = {
  feature: string;
  title: string;
  description: string;
  keys?: string;
  keywords?: string;
};
type Topic = { id: string; title: string; icon: IconName; actions: Action[] };
export type Entry = Action & Pick<Row, "status" | "note">;
export type Group = Omit<Topic, "actions"> & { entries: Entry[] };

// Several actions can share an inventory row. Join by name so reordering the source can't change support.
const topics: Topic[] = [
  {
    id: "links",
    title: "Open a link",
    icon: "link",
    actions: [
      {
        feature: "Peek interactive webpage overlay",
        title: "Preview a page in place",
        description:
          "Peek opens an interactive page over the one you’re reading. Dismiss it to return to the same spot.",
        keywords: "preview link without leaving peek stay on current page open a link without leaving page glance",
      },
      {
        feature: "Shift-click links to open Peek",
        title: "Open a link in Peek",
        description: "Shift-click a link with the gesture enabled in Settings → Links.",
        keys: "⇧ Click",
        keywords: "preview link without leaving",
      },
      {
        feature: "Cross-site links from Favorites/Pinned tabs open Peek",
        title: "Preview links from pinned sites",
        description: "Links to other sites from pins and Favorites can open in Peek automatically.",
      },
      {
        feature: "Expand a Peek into a tab",
        title: "Keep a preview as a tab",
        description: "Expand Peek when you’re ready to give the page its own tab.",
        keys: "⌘ O",
      },
      {
        feature: "Add a Peek to Split View",
        title: "Move a preview into Split View",
        description: "Use the split control in Peek when the original tab has room for another pane.",
      },
      {
        feature: "Reopen a closed Peek",
        title: "Bring back a closed preview",
        description: "Use Restore Last Closed Tab in the same window after closing Peek.",
        keys: "⇧ ⌘ T",
      },
      {
        feature: "Copy Peek URL as Markdown",
        title: "Copy the preview as Markdown",
        description: "Copy URL as Markdown uses the open Peek’s title and address.",
        keys: "⌥ ⇧ ⌘ C",
      },
      {
        feature: "“New Tab Created” toast for a background tab while the sidebar is hidden",
        title: "Open a link in the background",
        description: "Keep reading the current page while a new tab loads.",
        keys: "⌘ Click",
        keywords: "link new tab without leaving background",
      },
      {
        feature: "Show a link's destination on hover",
        title: "Check the destination",
        description: "Hover over a link to see where it leads before opening it.",
      },
      {
        feature: "Say where a link opens while a modifier is held",
        title: "Check what a click will do",
        description: "Hold a modifier key over a link to see how it will open.",
      },
      {
        feature: "“New Tab Created” toast for a background tab while the sidebar is hidden",
        title: "Notice a new background tab",
        description: "With the sidebar hidden, a brief “New Tab Created” message confirms the action.",
      },
      {
        feature: "Multiple pages in a Split View",
        title: "Compare up to four pages",
        description: "Split View keeps two to four tabs together in one sidebar entry.",
        keywords: "split screen side by side compare two pages split view show together at once",
      },
      {
        feature: "Horizontal and vertical splits",
        title: "Stack pages or put them side by side",
        description: "Switch the layout from a pane’s menu.",
        keywords: "compare two pages side by side split screen",
      },
      {
        feature: "Create splits by dragging tabs or links",
        title: "Drag a link or tab into a split",
        description: "Drop it at a page edge, or Option-click a link in the main page.",
        keys: "⌥ Click",
        keywords: "side by side open two pages split screen",
      },
      {
        feature: "Resize, reorder and focus split panes",
        title: "Make one pane wider",
        description: "Drag dividers, rearrange panes or click a page to focus it.",
      },
      {
        feature: "Pin and save Split Views",
        title: "Save a Split View",
        description: "Pin the group so the pages are ready to open together.",
      },
      {
        feature: "Custom Split View titles",
        title: "Name a split",
        description: "Give a group of pages one recognizable sidebar title.",
      },
      {
        feature: "Multiple pages in a Split View",
        title: "Duplicate a split",
        description: "Copy the split with its title, pane sizes and layout.",
      },
      {
        feature: "Custom Split View titles",
        title: "Give a split an icon",
        description: "Choose Change Icon to display the group as a single sidebar row.",
      },
      {
        feature: "Separate a page from a split",
        title: "Pull one page out",
        description: "Separate the focused page from its split to make it a standalone tab.",
      },
      {
        feature: "Multiple pages in a Split View",
        title: "Jump between panes",
        description: "Use Control-Shift and a number from 1 to 4 to focus a pane.",
        keys: "⌃ ⇧ 1–4",
      },
    ],
  },
  {
    id: "route",
    title: "Choose where links go",
    icon: "route",
    actions: [
      {
        feature: "Open links from other apps as the default browser",
        title: "Open links from other apps",
        description: "Make Ody your default browser to handle links from Mail, Messages and other apps.",
      },
      {
        feature: "Air Traffic Control / URL-routing rules",
        title: "Route links automatically",
        description: "In Settings → Links, Air Traffic Control checks your rules in order. The first match wins.",
        keywords: "air traffic control route links",
      },
      {
        feature: "Create, edit and remove routes",
        title: "Change a routing rule",
        description: "Add, edit or remove a rule when a project or destination changes.",
      },
      {
        feature: "URL matching: Is equal to / Contains",
        title: "Match a site or part of an address",
        description: "Use Contains for text anywhere in a URL. Is equal to compares the host and path.",
      },
      {
        feature: "Route matching links to a chosen Space",
        title: "Send work links to Work",
        description: "Pick a specific Space as the destination for matching links.",
      },
      {
        feature: "Route matching links to Little Arc",
        title: "Send a link to Little Ody",
        description: "Choose a separate quick window as a rule’s destination.",
      },
      {
        feature: "Most Recent Space as an individual rule destination",
        title: "Use the last Space you visited",
        description: "Choose Most Recent Space for a particular rule.",
      },
      {
        feature: "Default destination: chosen Space / Most Recent Space",
        title: "Pick a default Space",
        description: "Send unmatched external links to one Space or the most recently used one.",
      },
      {
        feature: "Default destination: Little Arc",
        title: "Make quick windows your default",
        description: "Set Little Ody as the default for links from other apps.",
      },
      {
        feature: "Apply routing when restoring archived tabs",
        title: "Route an archived tab",
        description: "A matching rule can change where a restored tab opens.",
      },
      {
        feature: "Apply routing when opening Peek destinations",
        title: "Route a link before previewing it",
        description: "A matching destination can take precedence over a link’s usual Peek behavior.",
      },
      {
        feature: "Reuse an already-open Little Arc window for the same link",
        title: "Reuse a routed window",
        description: "A matching Little Ody window can handle the same destination again.",
      },
      {
        feature: "Little Arc / quick browsing window",
        title: "Open a quick window",
        description: "Look something up in Little Ody without adding a tab to a Space.",
        keys: "⌥ ⌘ N",
      },
      {
        feature: "Enable/disable opening external links in Little Arc",
        title: "Choose how external links open",
        description: "Toggle Little Ody for links from other apps. Explicit rules take priority.",
      },
      {
        feature: "Little Arc / quick browsing window",
        title: "Switch profiles in a quick window",
        description: "Choose another profile in Little Ody to reload the page under that account.",
      },
      {
        feature: "Open the quick-window page in a Space",
        title: "Keep a page from Little Ody",
        description: "Use Open In to move it into a Space. Changing profiles reloads the page.",
      },
      {
        feature: "Launch Little Arc globally from another app",
        title: "Start a lookup from another app",
        description: "Enable the global Little Ody shortcut in Links settings. Tested in a development build.",
        keys: "⌥ ⌘ N",
        keywords: "global quick shortcut",
      },
      {
        feature: "Option-Command-click a link to open Little Arc",
        title: "Send one link to a small window",
        description: "Option-Command-click a link when the Little Ody gesture is enabled.",
        keys: "⌥ ⌘ Click",
        keywords: "small window outside link",
      },
      {
        feature: "Configure Little Arc auto-archive interval",
        title: "Set how long quick windows last",
        description: "Choose an archive interval of 1, 6 or 12 hours in Links settings.",
      },
      {
        feature: "Multiple simultaneous Little Arc windows",
        title: "Keep several quick windows open",
        description: "Use separate Little Ody windows for different links.",
      },
      {
        feature: "Reuse an identical external-link Little Arc window",
        title: "Avoid duplicate external links",
        description: "An identical link can reuse its original quick window if you haven’t navigated away.",
      },
      {
        feature: "Remember domain-specific profile selection",
        title: "Remember a profile for a site",
        description: "Little Ody can remember a host’s profile preference. Tested in a development build.",
      },
      {
        feature: "Filter Archive to Little Arc",
        title: "Find an old quick window",
        description: "Filter Archived Tabs in the Library by the Little Ody source.",
      },
      {
        feature: "Show/hide all Little Arc windows from the Dock",
        title: "Manage quick windows from the Dock",
        description: "Use the Dock menu to show or close all Little Ody windows together.",
        keywords: "dock little",
      },
    ],
  },
  {
    id: "lost",
    title: "Find a page again",
    icon: "undo",
    actions: [
      {
        feature: "Recent-tab switcher",
        title: "Switch back to your last tab",
        description: "Tap Control-Tab to go back. Hold Control for up to five recent tabs in this window’s profile.",
        keys: "⌃ Tab",
        keywords: "lost missing tab find last previous recent where did go",
      },
      {
        feature: "Recent-tab switcher",
        title: "Close a tab from the switcher",
        description:
          "While holding Control, highlight a card and press W to close that tab. Escape dismisses the switcher.",
      },
      {
        feature: "Search and switch to open tabs",
        title: "Find an open tab",
        description: "Type a title or address in the command bar and choose Switch to Tab.",
        keys: "⌘ T",
        keywords: "lost missing tab find switching where did go",
      },
      {
        feature: "Close tabs and reopen the last closed tab",
        title: "Reopen a tab you closed",
        description: "Restore the most recent close from this window. Repeat to step back through earlier closes.",
        keys: "⇧ ⌘ T",
        keywords: "lost missing tab find undo accidentally closed where did go",
      },
      {
        feature: "Webpage loading, back/forward, reload and stop",
        title: "Reload a crashed page",
        description: "If a page crashes, use Reload on its error screen to try again.",
      },
      {
        feature: "Browsing-history viewer",
        title: "Check browsing history",
        description: "Look through sites you’ve visited, even when a tab is no longer open.",
      },
      {
        feature: "Restore the sidebar and window selections after relaunch",
        title: "Restore a sidebar backup",
        description:
          "Use Help → Restore Data to inspect dated copies. Restoring relaunches Ody and keeps the current sidebar as a backup.",
        keywords: "lost sidebar restore backup",
      },
      {
        feature: "Archive browser and archived-tab restoration",
        title: "Bring an archived tab back",
        description: "Click an entry to preview it or choose Restore to return it to the sidebar.",
        keywords: "lost missing tab find older disappeared where did go",
      },
      {
        feature: "Search archived tabs",
        title: "Search the Archive",
        description: "Open Library → Archived Tabs and enter part of a title or URL.",
        keywords: "where did my tab go search older archived",
      },
      {
        feature: "Archive browser and archived-tab restoration",
        title: "Filter archived tabs",
        description: "Narrow the list by the reason a tab was archived or by its source.",
      },
      {
        feature: "Clear the entire Archive",
        title: "Empty the Archive",
        description: "Clear Archive asks for confirmation. Tested in a development build.",
      },
      {
        feature: "Automatic tab archiving",
        title: "Archive idle tabs automatically",
        description: "Inactive unpinned tabs can move into the Archive. Timing was checked in a development build.",
        keywords: "missing disappeared older tabs gone",
      },
      {
        feature: "Configure auto-archive interval per profile",
        title: "Choose when tabs get archived",
        description: "Set each profile to 12 hours, 24 hours, 7 days or 30 days.",
      },
      {
        feature: "Clear all ordinary tabs",
        title: "Clear Today",
        description: "Archive the ordinary tabs in this Space together. Pinned pages stay put.",
        keys: "⇧ ⌘ K",
      },
      {
        feature: "Clear all ordinary tabs",
        title: "Undo a group of closed tabs",
        description: "Edit → Undo restores a recent Clear action as a group in the same window.",
        keys: "⌘ Z",
      },
      {
        feature: "Close tabs and reopen the last closed tab",
        title: "Archive the tabs below one row",
        description: "Keep the upper part of your list and clear the tabs below the selected one.",
        keywords: "close tabs below",
      },
      {
        feature: "Reveal the current tab in the sidebar",
        title: "Reveal the current tab",
        description: "Use Tabs → Reveal Tab in Sidebar to locate the page you have open.",
      },
    ],
  },
  {
    id: "tabs",
    title: "Organize the sidebar",
    icon: "folder",
    actions: [
      {
        feature: "Vertical sidebar",
        title: "See tabs in a vertical list",
        description: "Read page titles down the side of your window.",
      },
      {
        feature: "Hide/reveal and resize the sidebar",
        title: "Make more room for the page",
        description: "Resize the sidebar or hide it and move to the edge to bring it back.",
        keys: "⌘ S",
      },
      {
        feature: "Optional top toolbar",
        title: "Put the toolbar on top",
        description: "Choose View → Show Toolbar to move the address controls above the page.",
      },
      {
        feature: "Favorites",
        title: "Keep Favorites across Spaces",
        description: "Put a site in the top grid to see it in every Space using the same profile.",
      },
      {
        feature: "Favorites",
        title: "Keep a Favorite’s current page",
        description:
          "Command-click a live Favorite to move that page to a tab and reload the Favorite’s saved address.",
      },
      {
        feature: "Pinned tabs",
        title: "Pin a page to a Space",
        description: "Keep frequently used tabs above Today and out of automatic archiving.",
        keys: "⌘ D",
      },
      {
        feature: "Ordinary / Today tabs",
        title: "Keep temporary tabs in Today",
        description: "Ordinary tabs live below your pinned items until you close or archive them.",
      },
      {
        feature: "Rename and duplicate tabs",
        title: "Rename or duplicate a tab",
        description: "Use a shorter label or open a second copy of a page.",
      },
      {
        feature: "Move and reorder tabs with drag and drop",
        title: "Rearrange tabs by dragging",
        description: "Drag tabs into a new order or drop one into a folder.",
      },
      {
        feature: "Custom tab icons",
        title: "Choose a tab icon",
        description: "Set or remove a custom icon. Tested in a development build.",
      },
      {
        feature: "Reset a pinned tab to its pinned URL",
        title: "Reset one pinned tab",
        description: "Return to the original address you pinned after following links.",
      },
      {
        feature: "Keyboard shortcuts",
        title: "Jump to a sidebar item",
        description: "Use numbered keyboard shortcuts. Command-9 goes to the last item.",
      },
      {
        feature: "Select and act on multiple tabs",
        title: "Select multiple tabs",
        description: "Act on a group of selected sidebar items together.",
      },
      {
        feature: "Collapse Pinned Tabs",
        title: "Collapse pinned tabs",
        description: "Hide the pinned section and remember that choice. Tested in a development build.",
      },
      {
        feature: "Folders and nested folders",
        title: "Nest folders",
        keywords: "organize a project",
        description: "Group pinned tabs in folders and subfolders up to seven levels deep.",
      },
      {
        feature: "Rename, duplicate and move folders",
        title: "Rename or move a folder",
        description: "Rename a folder or drag it to a different place in your sidebar.",
      },
      {
        feature: "Custom folder icons",
        title: "Give a folder an icon",
        description: "Choose an icon to recognize the folder at a glance.",
      },
      {
        feature: "Folder hover previews (Arc Folders)",
        title: "Preview a folder",
        description: "Hover over a collapsed folder to see its tabs in recent-visit order.",
      },
      {
        feature: "Folder search",
        title: "Search inside a folder",
        description: "Type in the hover preview to filter titles and URLs, including nested tabs.",
        keywords: "lost missing tab find folder where did it go",
      },
      {
        feature: "Folders and nested folders",
        title: "Expand or collapse all folders",
        description: "Use the folder commands in Tabs to change the whole list at once.",
      },
      {
        feature: "Folders and nested folders",
        title: "Undo a folder deletion",
        description: "Edit → Undo restores the folder and its nested items in order.",
      },
    ],
  },
  {
    id: "spaces",
    title: "Separate work and home",
    icon: "space",
    actions: [
      {
        feature: "Create, rename, reorder and delete Spaces",
        title: "Manage your Spaces",
        keywords: "organize a project",
        description: "Create, rename, reorder or delete a set of tabs for a project.",
      },
      {
        feature: "Space names and icons",
        title: "Name a Space and choose an icon",
        description: "Recognize it in the row of Spaces at the bottom of the sidebar.",
      },
      {
        feature: "Switch Spaces by gesture or keyboard",
        title: "Switch Spaces",
        description: "Swipe across the sidebar or use Control and the Space’s position.",
        keys: "⌃ 1–9",
      },
      {
        feature: "Spaces overview / management",
        title: "See all your Spaces",
        description: "Open Manage Spaces for an overview in the Library.",
      },
      {
        feature: "Space colors, gradients, texture and appearance",
        title: "Give each Space a color",
        description: "Edit the theme to adjust colors, gradients, grain and appearance.",
        keywords: "color themes dark organize a project",
      },
      {
        feature: "Create, rename, reorder and delete Spaces",
        title: "Move a Space into a folder",
        description: "Export a Space into a folder in another Space. Undo can bring it back.",
      },
      {
        feature: "Create, rename, reorder and delete Spaces",
        title: "Undo deleting a Space",
        description: "Use Edit → Undo in the same window to recover the deleted Space.",
      },
      {
        feature: "Separate browsing profiles",
        title: "Keep sign-ins separate",
        description: "Different profiles have their own logins, cookies, extensions and browsing history.",
        keywords: "separate personal work accounts home login",
      },
      {
        feature: "Assign profiles to Spaces",
        title: "Assign a profile to a Space",
        description:
          "Use Set Profile for separate accounts. Spaces using the same profile share Favorites and sign-ins.",
      },
      {
        feature: "Create, rename and delete profiles",
        title: "Manage browsing profiles",
        description: "Create, rename and remove profiles in Settings → Profiles. The first profile stays.",
      },
      {
        feature: "Multiple browser windows",
        title: "Open another browser window",
        description: "Keep a different page in view in each window.",
        keys: "⌘ N",
      },
      {
        feature: "Separate blank-window command",
        title: "Start with a blank window",
        description: "Open a separate blank window from the File menu.",
        keys: "⌃ ⌘ N",
      },
      {
        feature: "Move an active page between windows",
        title: "Move a live page between windows",
        description: "Transfer an open page to another window without starting from an empty tab.",
      },
      {
        feature: "Restore the sidebar and window selections after relaunch",
        title: "Return to your sidebar",
        description: "On relaunch, standard windows remember their Spaces and selections.",
      },
      {
        feature: "Full browser-session restoration",
        title: "Resume a session",
        description:
          "Returning standard windows can restore tab history and session storage. Incognito windows are excluded.",
      },
      {
        feature: "Incognito windows",
        title: "Open an Incognito window",
        description: "Start a separate private browsing session.",
        keys: "⇧ ⌘ N",
      },
      {
        feature: "Move and reorder tabs with drag and drop",
        title: "Undo moving items between Spaces",
        description: "Use Edit → Undo after moving a tab or folder with Move To.",
      },
      {
        feature: "Configure whether previous windows reopen at startup",
        title: "Choose what reopens",
        description: "Use Settings → Advanced to restore pages from your previous session.",
      },
    ],
  },
  {
    id: "searching",
    title: "Search and use shortcuts",
    icon: "search",
    actions: [
      {
        feature: "Command bar for addresses and web searches",
        title: "Open an address or search the web",
        description: "Start with an empty command bar or select the current address with Command-L.",
        keys: "⌘ T",
      },
      {
        feature: "Run browser actions from the command bar",
        title: "Run an action by name",
        description: "Type a command such as New Folder or Edit Theme and choose the action.",
      },
      {
        feature: "Search suggestions and history matches",
        title: "Find a past search or visit",
        description: "The command bar mixes suggestions with matches from your history.",
      },
      {
        feature: "Site Search shortcuts",
        title: "Search within a website",
        description: "Type a site keyword, press Tab when offered, then enter your search.",
      },
      {
        feature: "Choose and manage search engines per profile",
        title: "Set the search engine",
        description: "Choose a default search engine for each profile and manage alternatives.",
        keywords: "google search engine",
      },
      {
        feature: "Enable/disable search suggestions per profile",
        title: "Control search suggestions",
        description: "Turn query suggestions on or off for each profile.",
      },
      {
        feature: "Delete individual command-bar suggestions",
        title: "Remove a single suggestion",
        description: "Delete an individual removable result from the command bar.",
      },
      {
        feature: "Keyboard shortcuts",
        title: "Browse with keyboard shortcuts",
        description: "Use shortcuts for tabs, windows, Spaces, page actions and more.",
      },
      {
        feature: "Customize keyboard shortcuts",
        title: "Change a key combination",
        description: "Pick a command in Settings → Shortcuts and record a new combination.",
      },
      {
        feature: "Search/filter shortcut settings",
        title: "Find a shortcut",
        description: "Filter the list of commands in shortcut settings.",
      },
      {
        feature: "Reset individual/all keyboard shortcuts",
        title: "Restore default keys",
        description: "Reset one edited shortcut or restore all shortcuts together.",
      },
      {
        feature: "Prefer Arc versus website keyboard shortcuts",
        title: "Resolve a shortcut conflict",
        description: "Choose whether a shared shortcut goes to the website or Ody.",
        keywords: "shortcut priority",
      },
      {
        feature: "Command bar for addresses and web searches",
        title: "Search from the sidebar address",
        description: "With the top toolbar hidden, click the address to open the command bar over that field.",
      },
      {
        feature: "Create splits by dragging tabs or links",
        title: "Open a search beside this page",
        description: "Type an address in the new-tab command bar and use Option-Return to add a pane.",
        keys: "⌥ Return",
      },
    ],
  },
  {
    id: "inbox",
    title: "Check mail and meetings",
    icon: "mail",
    actions: [
      {
        feature: "Google Mail previews and Favorite unread badge",
        title: "Preview unread Gmail",
        description:
          "Hover over a Gmail pin or Favorite. A dot on the Favorite marks new mail since your last visit. Social and Promotions are excluded.",
        keywords: "email dot badge gmail preview",
      },
      {
        feature: "Google Calendar hover previews",
        title: "See upcoming Google Calendar events",
        description:
          "Connect your calendar from a pinned tab or Favorite. Requires a build configured for Google sign-in.",
      },
      {
        feature: "Notion Calendar previews",
        title: "Check Notion Calendar",
        description:
          "Preview primary calendars connected through Google in this profile. Requires Google sign-in support.",
      },
      {
        feature: "Outlook Calendar previews",
        title: "Preview Outlook Calendar",
        description:
          "Connect an account to see events from its default calendar. Requires a Microsoft app registration.",
      },
      {
        feature: "Outlook Mail previews",
        title: "Read Outlook inbox previews",
        description: "Connect Outlook Mail to see up to 25 unread messages. Requires a Microsoft app registration.",
      },
      {
        feature: "Recent-page previews for Linear, Notion and Figma",
        title: "Revisit work in Linear, Notion and Figma",
        description: "Hover over a pin or Favorite to pick a page you visited recently in this profile.",
      },
      {
        feature: "Enable/disable each supported preview integration",
        title: "Pick your sidebar previews",
        description: "Open Settings → General → Previews Settings to manage folders, mail, calendars and recent pages.",
      },
      {
        feature: "Toggle site previews from Site Controls",
        title: "Turn off previews for a site",
        description: "Use Site Controls on Google Calendar, Gmail, Linear, Notion or Figma.",
      },
    ],
  },
  {
    id: "watch",
    title: "Watch, listen and present",
    icon: "play",
    actions: [
      {
        feature: "Picture-in-Picture / automatic video mini-player",
        title: "Keep a video in sight",
        description:
          "On supported sites, Picture-in-Picture follows you when you leave a playing video and returns when you go back.",
        keywords: "keep watching video switching tabs pip floating player playback browse background",
      },
      {
        feature: "Enable/disable automatic Picture-in-Picture",
        title: "Control automatic Picture-in-Picture",
        description: "Turn it off in Advanced settings or block automatic video pop-outs for one site.",
      },
      {
        feature: "Sidebar audio player and media controls",
        title: "Control background playback",
        description:
          "Use the sidebar mini player to pause, resume or change volume. Track controls depend on the site.",
        keywords: "pause music sound player",
      },
      {
        feature: "Mute a tab from the browser UI",
        title: "Mute one tab",
        description: "Use the speaker control on the playing tab.",
        keywords: "mute sound music",
      },
      {
        feature: "Enter and exit fullscreen from a webpage video",
        title: "Play video in full screen",
        description: "Use the player’s full-screen control and return to your page when you’re done.",
      },
      {
        feature: "Play AAC, H.264 and Widevine-protected media",
        title: "Play common media formats",
        description:
          "AAC, H.264 and Widevine are supported. Services requiring Widevine host verification may refuse playback.",
        keywords: "drm streaming",
      },
      {
        feature: "Cast a browser tab",
        title: "Open the Cast dialog",
        description: "Choose View → Cast to look for a device. Playback on a receiving device hasn’t been verified.",
      },
      {
        feature: "Switch a tab share to another tab from the sidebar",
        title: "Change the tab you’re sharing",
        description:
          "When sharing one tab, use Share this tab instead on an eligible row. A yellow ring marks the shared tab.",
        keywords:
          "switch tab share call meeting presenting screen share sharing switch what other people see zoom presentation",
      },
      {
        feature: "Picture-in-Picture / automatic video mini-player",
        title: "Move a floating video",
        description:
          "Drag the player across the screen or throw it toward a corner. It remembers the corner when you reopen it.",
      },
    ],
  },
  {
    id: "share",
    title: "Save and share a page",
    icon: "share",
    actions: [
      {
        feature: "Copy the current URL with confirmation",
        title: "Copy a clean link",
        description: "Copy URL removes known tracking parameters such as utm_source and shows a confirmation.",
        keys: "⇧ ⌘ C",
        keywords: "copy share clean link without trackers tracking codes what I found",
      },
      {
        feature: "Copy current URL as Markdown",
        title: "Copy the page as Markdown",
        description: "Paste the page title and address as a formatted link.",
        keys: "⌥ ⇧ ⌘ C",
      },
      {
        feature: "Copy URL as Quote / share selected-text quote",
        title: "Share a quote and its source",
        description:
          "Select text and copy it with a link to the passage. The result is plain text, without a hosted quote page.",
        keys: "⌃ ⇧ ⌘ C",
        keywords: "highlight selected copy quote part of a page what I found",
      },
      {
        feature: "Copy multiple selected tab URLs",
        title: "Copy several tab addresses",
        description: "Select multiple tabs in the sidebar and copy their URLs together.",
      },
      {
        feature: "Share a page URL through the system share sheet",
        title: "Share through macOS",
        description: "Open Share from the tab menu, File menu or Site Controls for a shareable web page.",
      },
      {
        feature: "Region capture and capture editing",
        title: "Capture a region",
        description: "Choose Capture and drag over part of the page. Copy it, save it or send it to the Library.",
        keys: "⇧ ⌘ 2",
        keywords: "take screenshot screen shot snip image capture share part of a page what I found",
      },
      {
        feature: "Capture annotations",
        title: "Mark up a screenshot",
        description: "Add arrows, text, shapes, drawings or an image. Move annotations and change their colors.",
        keywords: "screenshot draw share what I found",
      },
      {
        feature: "Capture Full Page",
        title: "Capture a full page",
        description:
          "Copy a JPEG of the page and use Save in the confirmation to keep it. Very tall pages may be cut off.",
        keywords: "take screenshot scrolling",
      },
      {
        feature: "Capture in Portrait Mode",
        title: "Frame a portrait capture",
        description: "Preview a background and watermark. Click to copy or use the context menu to save a PNG.",
        keywords: "screenshot watermark",
      },
      {
        feature: "Media gallery",
        title: "Open a capture’s source",
        description: "Return to the original page from a recent capture that has a saved source URL.",
        keywords: "go back to a screenshot website source",
      },
    ],
  },
  {
    id: "files",
    title: "Find downloads and captures",
    icon: "save",
    actions: [
      {
        feature: "Library",
        title: "Browse your Library",
        description: "See downloads, saved media, Spaces and archived tabs beside the current page.",
        keys: "⇧ ⌘ L",
        keywords: "library downloads",
      },
      {
        feature: "Downloads manager",
        title: "Manage downloads",
        description: "Review files across profiles, search by name and filter by profile.",
        keys: "⇧ ⌘ J",
        keywords: "where did i save files find download",
      },
      {
        feature: "Configure download location per profile",
        title: "Choose a download folder",
        description: "Set where each profile saves new downloads.",
      },
      {
        feature: "Display download progress",
        title: "See download progress",
        description: "Check the Library button for combined progress or open the list for file details.",
      },
      {
        feature: "Cancel an active download",
        title: "Stop a download",
        description: "Cancel an active transfer from the recent list or Downloads.",
      },
      {
        feature: "Recent downloads on Library hover",
        title: "See recent files",
        description: "Hover over Library for the four most recent items from your selected sources.",
        keywords: "where did i save files find download",
      },
      {
        feature: "Library lists downloads outside the Downloads folder",
        title: "Find files saved by Ody",
        description: "See downloads made in Ody, including files saved to a folder you chose.",
      },
      {
        feature: "Remember the selected Library section",
        title: "Pick up where you left off",
        description: "The Library remembers the last section you used across launches.",
      },
      {
        feature: "Move Library files to macOS Trash",
        title: "Move a file to Trash",
        description: "Use Move to Trash for a finished download. Hide from Ody keeps the file on disk.",
      },
      {
        feature: "Media gallery",
        title: "Browse saved captures",
        description: "Search Media by filename or source address. Open a capture to preview or share it.",
        keywords: "where did i save files find screenshot",
      },
      {
        feature: "Downloads manager",
        title: "Preview a finished download",
        description:
          "Click a finished file to see an image or Quick Look preview, then open it or reveal it in Finder.",
      },
      {
        feature: "Downloads manager",
        title: "Drag out a downloaded file",
        description: "Drag a finished item from the recent list into another app.",
      },
      {
        feature: "Downloads manager",
        title: "Open a file when it’s ready",
        description: "Click an active download in the Library to open it when it finishes.",
      },
    ],
  },
  {
    id: "control",
    title: "Control what sites can do",
    icon: "control",
    actions: [
      {
        feature: "Ad blocker",
        title: "Block ads and trackers",
        description:
          "Enable Block Ads or Block Trackers in General. Lists must download first. Switches and site exceptions apply to every profile.",
        keywords: "adblock ads trackers tracking privacy block ads stop tracking",
      },
      {
        feature: "Ad blocker",
        title: "Allow one site through the blocker",
        description: "Turn blocking off for the current host in Site Controls, then reload the page.",
      },
      {
        feature: "Install and manage Chrome extensions",
        title: "Install Chrome extensions",
        description: "Use the Chrome Web Store and manage installed extensions from the Extensions menu.",
        keywords: "web store addon plugins",
      },
      {
        feature: "Install and manage Chrome extensions",
        title: "Pin an extension",
        description: "Click its pin in Site Controls to keep it near the address field or toolbar.",
      },
      {
        feature: "Install and manage Chrome extensions",
        title: "Open the extension picker",
        description: "Find an installed extension for the current profile.",
        keys: "⌘ E",
        keywords: "extension menu",
      },
      {
        feature: "Site Controls and per-site permission settings",
        title: "Change a site’s permissions",
        description: "Open Site Controls to review and change permissions for the page.",
      },
      {
        feature: "Permission prompts for camera, microphone, location, etc.",
        title: "Answer access requests",
        description: "Allow or decline a site’s camera, microphone or location request.",
      },
      {
        feature: "Device choosers for WebUSB, WebHID and Web Serial",
        title: "Choose a connected device",
        description: "Select a device when a site asks for USB, HID or serial access.",
      },
      {
        feature: "Connection-security indicator",
        title: "Check the connection indicator",
        description: "See the current site’s connection status.",
      },
      {
        feature: "View a page's certificate",
        title: "Inspect a certificate",
        description: "Open the site’s certificate details to check the issuer and validity.",
      },
      {
        feature: "Clear browsing data / privacy settings UI",
        title: "Clear browsing data",
        description: "Open privacy settings to manage the data stored for a profile.",
      },
      {
        feature: "Password manager",
        title: "Save and fill passwords",
        description: "Respond to the save prompt, fill saved logins and manage passwords in the profile.",
        keywords: "saved login password auto fill",
      },
      {
        feature: "Address and payment autofill UI",
        title: "Save addresses and payment cards",
        description: "Ody supports save prompts and payment settings. Filling every kind of form hasn’t been verified.",
      },
      {
        feature: "Per-profile notifications settings",
        title: "Manage notifications",
        description: "Set notification preferences separately for each profile.",
      },
    ],
  },
  {
    id: "pages",
    title: "Read and navigate",
    icon: "folder2",
    actions: [
      {
        feature: "Webpage loading, back/forward, reload and stop",
        title: "Navigate a page",
        description: "Go back, go forward, reload or stop a page while it loads.",
      },
      {
        feature: "Force Refresh",
        title: "Force a refresh",
        description: "Reload the page without using cached content.",
        keys: "⇧ ⌘ R",
      },
      {
        feature: "Clear Cookies and Refresh",
        title: "Clear cookies and refresh",
        description: "Remove site cookies before reloading. This may sign you out.",
      },
      {
        feature: "Clear Cache and Refresh",
        title: "Clear cache and refresh",
        description: "Clear cached content and load a fresh copy of the page.",
      },
      {
        feature: "Live page titles, URLs, favicons and loading indicators",
        title: "See which page is loading",
        description: "Live titles, site icons, addresses and loading indicators identify each page.",
      },
      {
        feature: "Tidy titles for known sites (bundled rules)",
        title: "Shorten familiar page titles",
        description: "Built-in rules tidy titles for known sites without an AI service.",
      },
      {
        feature: "Find in page",
        title: "Find text on the page",
        description: "Look for a word and jump between occurrences.",
        keys: "⌘ F",
      },
      {
        feature: "Native page/link/image/text context menus",
        title: "Search for selected text",
        description: "Use the selection’s context menu to search for the highlighted text.",
      },
      {
        feature: "Page zoom",
        title: "Zoom a page",
        description: "Increase or decrease page size, or return to the default zoom.",
      },
      {
        feature: "Print and Save as PDF",
        title: "Print or save a PDF",
        description: "Open print preview to pick an output. Preview was checked, final output wasn’t.",
        keys: "⌘ P",
      },
      {
        feature: "Save Page As",
        title: "Save a web page",
        description: "Open Save Page As to choose a destination. The save dialog was verified.",
        keys: "⇧ ⌘ S",
      },
      {
        feature: "Native page/link/image/text context menus",
        title: "Use page context menus",
        description: "Right-click a link, image, selection or page to see actions for that item.",
      },
      {
        feature: "Full-screen browser window",
        title: "Fill the screen",
        description: "Enter or exit full screen for the browser window.",
      },
      {
        feature: "JavaScript alert, confirm and prompt dialogs",
        title: "Respond to page dialogs",
        description: "Read alerts, confirm a choice or type a response when a page asks.",
      },
      {
        feature: "Allow/disallow dragging the window from webpage tops",
        title: "Drag the window from a page",
        description: "Allow or disable window dragging from the top edge of webpages in Advanced settings.",
      },
      {
        feature: "Show full URL in the toolbar",
        title: "Show the full address",
        description: "Enable full URLs when the top toolbar is visible.",
      },
    ],
  },
  {
    id: "dev",
    title: "Inspect and debug",
    icon: "code",
    actions: [
      {
        feature: "Chromium DevTools, inspector and console",
        title: "Inspect a website",
        description: "Open Chromium DevTools for the element inspector, JavaScript console and network activity.",
        keys: "⌥ ⌘ I",
      },
      {
        feature: "View page source",
        title: "View the page source",
        description: "Read the source behind the current page.",
      },
      {
        feature: "Arc Developer Mode tabs",
        title: "Use Developer Mode tabs",
        description: "Get a developer toolbar and distinct sidebar styling for development pages.",
      },
      {
        feature: "Developer Mode for localhost and its subdomains",
        title: "Recognize local development sites",
        description: "Developer Mode can apply to localhost and its subdomains.",
      },
      {
        feature: "Toggle Developer Mode by shortcut",
        title: "Toggle Developer Mode for a site",
        description: "Switch the current site in or out of Developer Mode.",
        keys: "⌃ D",
      },
      {
        feature: "Developer Mode reload menu",
        title: "Pick a reload method",
        description: "Use the developer toolbar’s reload menu for a refresh or a deeper reset.",
      },
      {
        feature: "Developer Mode JSON formatter installation",
        title: "Format JSON",
        description: "Developer Mode installs JSON Formatter from the Chrome Web Store once per regular profile.",
      },
      {
        feature: "Browser task manager",
        title: "Copy troubleshooting details",
        description: "Use Help → Troubleshooting → Copy Ody Info for a report about your setup.",
      },
      {
        feature: "Browser task manager",
        title: "Locate browser data",
        description: "Reveal Ody Data opens the browser’s data location in Finder.",
      },
      {
        feature: "Browser task manager",
        title: "Open the browser task manager",
        description: "Inspect browser processes through Help → Troubleshooting → Open Task Manager.",
        keywords: "memory cpu",
      },
    ],
  },
  {
    id: "start",
    title: "Move in and stay up to date",
    icon: "archive",
    actions: [
      {
        feature: "Import from another browser",
        title: "Import from another browser",
        description:
          "Move history and bookmarks from Chrome, Brave, Edge, Dia, Safari or Firefox. Safari can use exported passwords. Firefox can bring form entries.",
        keywords: "move bring bookmarks over migration",
      },
      {
        feature: "Import multiple browser profiles",
        title: "Import Spaces and Favorites",
        description:
          "Bring over a local Arc sidebar with Spaces and shared Favorites. Other browser imports work one profile at a time.",
        keywords: "import migration",
      },
      {
        feature: "Import from another browser",
        title: "Import a saved link list",
        description:
          "Use a supported Arc Markdown export to bring links into Ody. The file doesn’t preserve every sidebar detail.",
      },
      {
        feature: "Manually check for browser updates",
        title: "Check for updates",
        description: "Manually check for a new version of Ody in a build with the updater.",
      },
      {
        feature: "Automatic browser updates",
        title: "Install updates automatically",
        description:
          "In a packaged build, turn on automatic updates in General to download updates and install them when you quit.",
      },
      {
        feature: "Update-available prompt and restart workflow",
        title: "Restart to update",
        description: "Use the sidebar banner to restart into a downloaded update.",
      },
      {
        feature: "Warn before quitting",
        title: "Confirm before quitting",
        description: "Enable Warn before quitting in General to help prevent accidental exits.",
        keywords: "quit warning",
      },
      {
        feature: "Tab-reordering haptic-feedback switch",
        title: "Control haptic feedback",
        description: "Toggle feedback when reordering tabs. Physical feedback hasn’t been verified on every trackpad.",
      },
      {
        feature: "More Settings: open advanced Chromium settings",
        title: "Open advanced browser settings",
        description: "Choose More Settings in Advanced to open Chromium’s settings.",
      },
      {
        feature: "Update-available prompt and restart workflow",
        title: "Read what changed",
        description: "Use the post-update summary to open the release notes.",
      },
    ],
  },
];

function fallback(row: Row): Entry {
  return {
    ...row,
    title: row.feature.replaceAll("Little Arc", "Little Ody"),
    description:
      row.status === "none" ? "The Ody inventory doesn’t confirm support for this feature." : row.note || row.section,
  };
}

export function catalog(rows: Row[]): Group[] {
  const byName = new Map(rows.map((row) => [row.feature, row]));
  const used = new Set<string>();
  const groups: Group[] = topics
    .map(({ actions, ...topic }) => ({
      ...topic,
      entries: actions.flatMap((action) => {
        const row = byName.get(action.feature);
        if (!row || row.status === "none") return [];
        used.add(row.feature);
        return [{ ...action, status: row.status, note: row.note }];
      }),
    }))
    .filter((group) => group.entries.length);
  const other = rows.filter((row) => row.status !== "none" && !used.has(row.feature));
  if (other.length) groups.push({ id: "other", title: "More in Ody", icon: "list", entries: other.map(fallback) });
  const missing = rows.filter((row) => row.status === "none");
  if (missing.length)
    groups.push({ id: "missing", title: "Not confirmed in Ody", icon: "list", entries: missing.map(fallback) });
  return groups;
}
