import { readFile } from "node:fs/promises";

export type Status = "ok" | "part" | "none";
export type Row = { section: string; feature: string; status: Status; note: string };

const SOURCE = "https://raw.githubusercontent.com/odybrowser/ody/main/docs/features/README.md";

const plain = (cell: string) =>
  cell
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[†`*]/g, "")
    .trim();

const rowsOf = (section: string, line: string): Row[] => {
  const cells = line.match(/^\|(.+)\|\s*$/)?.[1].split("|");
  if (cells?.length !== 3) return [];
  const [feature, , ody] = cells.map(plain);
  if (feature === "Feature" || feature.startsWith("---")) return [];
  const status: Status = ody === "✅" ? "ok" : ody === "☐" ? "none" : "part";
  return [{ section, feature, status, note: status === "part" ? ody : "" }];
};

/** Reads the checklist tables of the feature inventory in the ody repo. */
export function parse(markdown: string): Row[] {
  const [preamble, ...chapters] = markdown.split(/^## /m);
  const sections = [
    { name: "", lines: preamble.split("\n") },
    ...chapters.map((chapter) => {
      const [heading, ...lines] = chapter.split("\n");
      return { name: heading.trim(), lines };
    }),
  ];
  // The retired table and the coverage notes after it are not part of the checklist.
  const retired = sections.findIndex((section) => section.name.startsWith("Retired"));
  return sections
    .slice(0, retired === -1 ? undefined : retired)
    .flatMap(({ name, lines }) => lines.flatMap((line) => rowsOf(name, line)));
}

/** `ODY_INVENTORY` names a local copy of the file, for building offline. */
export async function inventory(): Promise<Row[]> {
  const local = process.env.ODY_INVENTORY;
  if (local) return parse(await readFile(local, "utf8"));
  const response = await fetch(SOURCE);
  if (!response.ok) throw new Error(`Feature inventory: ${response.status} from ${SOURCE}`);
  const rows = parse(await response.text());
  if (!rows.length) throw new Error("Feature inventory: no rows parsed");
  return rows;
}

export const tally = (rows: Row[]) => ({
  ok: rows.filter((r) => r.status === "ok").length,
  part: rows.filter((r) => r.status === "part").length,
  none: rows.filter((r) => r.status === "none").length,
});

/** The rows grouped by the inventory section they come from, in order. */
export const groupSections = (rows: Row[]) =>
  [...new Set(rows.map((row) => row.section))].map((name) => ({
    name,
    rows: rows.filter((row) => row.section === name),
  }));
