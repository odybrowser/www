import { existsSync } from "node:fs";
import { join } from "node:path";

/** Whether `public/clips/<id>.mp4` exists. */
export const hasClip = (id: string) => existsSync(join(process.cwd(), "public/clips", `${id}.mp4`));
