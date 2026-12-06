import * as stylex from "@stylexjs/stylex";
import { Fit } from "@/components/Fit";
import { hasClip } from "@/lib/clips";
import { SCENES } from "./Scenes";
import { styles } from "./styles";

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
