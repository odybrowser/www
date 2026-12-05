import { existsSync } from "node:fs";
import { join } from "node:path";
import { Fit } from "./Fit";
import { SCENES } from "./scenes";

export const hasClip = (id: string) => existsSync(join(process.cwd(), "public/clips", `${id}.mp4`));

/** A feature's recording from `public/clips/<id>.mp4` when there is one, else its drawing, else a placeholder. */
export function Media({ id }: { id: string }) {
  if (hasClip(id))
    return <video className="clip" src={`/clips/${id}.mp4`} autoPlay muted loop playsInline preload="metadata" />;
  const scene = SCENES[id];
  if (!scene) return <div className="ph">Recording coming</div>;
  return (
    <Fit w={800} h={500}>
      {scene}
    </Fit>
  );
}
