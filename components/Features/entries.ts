import type { ClipAsset } from "@/lib/clips";
import type { Detail } from "@/lib/features";
import type { Row, Status } from "@/lib/inventory";

export type Entry = Row & { detail?: Detail; clip?: ClipAsset | null };

export const statuses: Record<Status, string> = { ok: "Works", part: "In part", none: "Not yet" };

const categories: Record<string, string> = {
  "Sidebar, tabs and folders": "Sidebar & tabs",
  "Spaces, profiles and windows": "Spaces & windows",
  "General and Advanced settings": "Settings",
  "Little Arc: quick windows": "Little Ody",
};

export const category = (name: string) => categories[name] ?? name.split(":")[0];

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/⌃|\bctrl\b/g, " control ")
    .replace(/⇥/g, " tab ")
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

export function search(entries: Entry[], query: string, section: string, status: string) {
  const term = normalize(query);
  const words = term.split(" ");
  const matches = entries.filter((entry) => {
    if (section && section !== entry.section) return false;
    if (status && status !== entry.status) return false;
    const text = normalize(
      [entry.feature, entry.detail?.title, entry.detail?.text, entry.section, category(entry.section), entry.note].join(
        " ",
      ),
    );
    return words.every((word) => text.includes(word));
  });

  if (!term) return matches;
  function rank(entry: Entry) {
    const title = normalize(entry.detail?.title ?? entry.feature);
    if (title === term) return 0;
    if (title.includes(term)) return entry.status === "none" ? 2 : 1;
    return 3;
  }
  return matches.sort((a, b) => rank(a) - rank(b));
}
