import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";

export function Scene() {
  return (
    <picture {...stylex.props(styles.scene)}>
      <source media="(max-width: 700px)" srcSet="/hero/swell-narrow.webp" width={1316} height={1128} />
      <img
        {...stylex.props(styles.window)}
        src="/hero/swell.webp"
        width={2300}
        height={1240}
        fetchPriority="high"
        alt="Sail the web. Ody’s Weekend Space with four Favorites and the Swell sailing journal open."
      />
    </picture>
  );
}
