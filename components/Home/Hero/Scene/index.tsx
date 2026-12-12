import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";

export function Scene() {
  return (
    <picture {...stylex.props(styles.scene)}>
      <source media="(max-width: 560px), (orientation: portrait)" srcSet="/hero/milos-portrait.webp" />
      <img
        {...stylex.props(styles.art)}
        src="/hero/milos.webp"
        fetchPriority="high"
        width={1536}
        height={1024}
        alt=""
      />
    </picture>
  );
}
