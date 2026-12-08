import * as stylex from "@stylexjs/stylex";
import { Fit } from "@/components/Fit";
import { Recording } from "@/components/Recording";
import { getClip } from "@/lib/clips";
import { SCENES } from "./Scenes";
import { styles } from "./styles";

export function Media({ id }: { id: string }) {
  const clip = getClip(id);
  if (clip) return <Recording {...stylex.props(styles.clip)} clip={clip} autoPlay />;
  const scene = SCENES[id];
  if (!scene) return <div {...stylex.props(styles.placeholder)}>Recording coming</div>;
  return (
    <Fit w={800} h={500}>
      {scene}
    </Fit>
  );
}
