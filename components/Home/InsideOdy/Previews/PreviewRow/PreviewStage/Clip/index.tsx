import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";
import { useClipPlayback } from "./useClipPlayback";

export function Clip({ id, playing }: { id: string; playing: boolean }) {
  const ref = useClipPlayback(playing);
  // The fragment makes Safari draw the first frame of a video that hasn't played.
  return (
    <video
      ref={ref}
      {...stylex.props(styles.clip)}
      src={`/clips/${id}.mp4#t=0.001`}
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}
