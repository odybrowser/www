import * as stylex from "@stylexjs/stylex";
import { Recording } from "@/components/Recording";
import type { ClipAsset } from "@/lib/clips";
import { styles } from "./styles";
import { useClipPlayback } from "./useClipPlayback";

export function Clip({ clip, playing }: { clip: ClipAsset; playing: boolean }) {
  const ref = useClipPlayback(playing);
  return <Recording ref={ref} {...stylex.props(styles.clip)} clip={clip} />;
}
