import type { ClipAsset } from "@/lib/clips";
import type { Detail } from "@/lib/features";
import type { Row } from "@/lib/inventory";

export type Entry = Row & { detail?: Detail; clip?: ClipAsset | null };

const categories: Record<string, string> = {
  "Sidebar, tabs and folders": "Sidebar & tabs",
  "Spaces, profiles and windows": "Spaces & windows",
  "General and Advanced settings": "Settings",
  "Little Arc: quick windows": "Little Ody",
};

const category = (name: string) => categories[name] ?? name.split(":")[0];

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/⌃|\bctrl\b/g, " control ")
    .replace(/⇥/g, " tab ")
    .replace(/(?:⌘|\bcmd\b|\bcommand\b)\s*[-+]?\s*t\b/g, " open tabs ")
    .replace(/\bgmail\b/g, "google mail")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\b(?:control tab|(?:i )?lost (?:a |my )?tab)\b/g, "recent tab")
    .replace(/\bpip\b/g, "picture in picture")
    .replace(/\bfavourite/g, "favorite")
    .replace(/\bcolour/g, "color")
    .replace(/\bhotkeys?\b/g, "keyboard shortcut")
    .replace(/\bside by side\b/g, "split view")
    .replace(/\bsplitscreen\b|\bsplit screen\b/g, "split view")
    .trim();

export function search(entries: Entry[], query: string) {
  const term = normalize(query);
  if (!term) return [];
  const words = term.split(" ");
  const matches = entries.filter(({ feature, detail, section, note, status }) => {
    const text = normalize(
      [feature, detail?.title, status === "ok" ? detail?.text : "", section, category(section), note].join(" "),
    );
    return words.every((word) => text.includes(word));
  });

  function rank(entry: Entry) {
    const title = normalize(entry.detail?.title ?? entry.feature);
    const feature = normalize(entry.feature);
    if (title === term || feature === term) return 0;
    if (title.includes(term) || feature.includes(term)) {
      if (entry.status === "none") return 4;
      return entry.detail ? 1 : 2;
    }
    if (entry.status === "ok" && entry.detail) return 3;
    return entry.status === "none" ? 6 : 5;
  }
  return matches.sort((a, b) => rank(a) - rank(b));
}
