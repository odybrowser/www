import { existsSync } from "node:fs";
import { join } from "node:path";

export type ClipAsset = { mp4: string; webm?: string; poster?: string };

export function getClip(id: string): ClipAsset | null {
  const base = `/clips/${id}`;
  const exists = (extension: string) => existsSync(join(process.cwd(), "public", `${base}.${extension}`));
  if (!exists("mp4")) return null;
  return {
    mp4: `${base}.mp4`,
    webm: exists("webm") ? `${base}.webm` : undefined,
    poster: exists("webp") ? `${base}.webp` : undefined,
  };
}
