import { existsSync } from "node:fs";
import { join } from "node:path";
import * as stylex from "@stylexjs/stylex";
import { color, font } from "@/styles/tokens.stylex";
import { Fit } from "./Fit";
import { SCENES } from "./scenes";

const styles = stylex.create({
  clip: {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center top",
  },
  placeholder: {
    display: "grid",
    placeItems: "center",
    width: "100%",
    height: "100%",
    backgroundImage: `repeating-linear-gradient(135deg, ${color.paper2} 0 6px, #f1ede4 6px 12px)`,
    color: color.ink2,
    font: `13px ${font.mono}`,
  },
});

export const hasClip = (id: string) => existsSync(join(process.cwd(), "public/clips", `${id}.mp4`));

/** A feature's recording from `public/clips/<id>.mp4` when there is one, else its drawing, else a placeholder. */
export function Media({ id }: { id: string }) {
  if (hasClip(id))
    return (
      <video
        {...stylex.props(styles.clip)}
        src={`/clips/${id}.mp4`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    );
  const scene = SCENES[id];
  if (!scene) return <div {...stylex.props(styles.placeholder)}>Recording coming</div>;
  return (
    <Fit w={800} h={500}>
      {scene}
    </Fit>
  );
}
