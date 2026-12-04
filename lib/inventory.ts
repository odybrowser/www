import { readFile } from "node:fs/promises";

export type Status = "ok" | "part" | "none";
export type Row = { section: string; feature: string; status: Status; note: string };

const SOURCE = "https://raw.githubusercontent.com/odybrowser/ody/main/docs/features/README.md";

const plain = (cell: string) =>
  cell
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[†`*]/g, "")
    .trim();

/** Reads the checklist tables of the feature inventory in the ody repo. */
export function parse(markdown: string): Row[] {
  const rows: Row[] = [];
  let section = "";
  for (const line of markdown.split("\n")) {
    if (line.startsWith("## ")) {
      section = line.slice(3).trim();
      // The retired table and the coverage notes after it are not part of the checklist.
      if (section.startsWith("Retired")) break;
      continue;
    }
    const cells = line.match(/^\|(.+)\|\s*$/)?.[1].split("|");
    if (cells?.length !== 3) continue;
    const [feature, , ody] = cells.map(plain);
    if (feature === "Feature" || feature.startsWith("---")) continue;
    const status: Status = ody === "✅" ? "ok" : ody === "☐" ? "none" : "part";
    rows.push({ section, feature, status, note: status === "part" ? ody : "" });
  }
  return rows;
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
