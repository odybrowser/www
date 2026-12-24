import type { Group } from "../catalog";

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/\bfavourite/g, "favorite")
    .replace(/\borganise/g, "organize")
    .replace(/\bcolour/g, "color")
    .replace(/\bhotkeys?\b/g, "shortcut")
    .replace(/\bsplitscreen\b/g, "split screen")
    .replace(/[^\p{L}\p{N}⌘⇧⌥⌃]+/gu, " ")
    .trim();

const skip = new Set(
  "a an the what my i to how do can is in of for me it on and was want did when this while from".split(" "),
);
function keywords(text: string) {
  return normalize(text)
    .split(" ")
    .filter((word) => word && !skip.has(word))
    .map((word) =>
      word.replace(
        /^(tab|link|page|bookmark|window|video|folder|download|screenshot|space|extension|shortcut)s$/,
        "$1",
      ),
    );
}
export function results(groups: Group[], query: string, topic: string, filter: string) {
  const terms = keywords(query);
  const searching = terms.length > 0;
  return groups.flatMap((group) => {
    if (topic && group.id !== topic) return [];
    if (group.id === "missing" && !searching && filter !== "none") return [];
    const entries = group.entries.filter((entry) => {
      if (filter === "keys" && !entry.keys) return false;
      if (filter && filter !== "keys" && entry.status !== filter) return false;
      if (!searching) return true;
      const text = normalize([entry.feature, entry.title, entry.keywords, entry.description, entry.keys].join(" "));
      return terms.every((word) => text.includes(word));
    });
    return entries.length ? [{ ...group, entries }] : [];
  });
}
