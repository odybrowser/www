import * as stylex from "@stylexjs/stylex";
import { Demo } from "./Demo";
import { styles } from "./styles";

export function Spaces() {
  return (
    <section id="spaces" {...stylex.props(styles.section)}>
      <picture {...stylex.props(styles.browser)}>
        <source
          media="(max-width: 560px), (orientation: portrait)"
          srcSet="/hero/weekend-narrow.webp"
          width={1316}
          height={1128}
        />
        <img
          {...stylex.props(styles.window)}
          src="/hero/weekend.webp"
          width={2040}
          height={1226}
          fetchPriority="high"
          alt="Ody’s Weekend Space with four Favorites, pinned trip notes and The slow train to Fuji open in Swell."
        />
      </picture>
      <div {...stylex.props(styles.showcase)}>
        <div {...stylex.props(styles.copy)}>
          <h2 {...stylex.props(styles.title)}>
            A Space for <br />
            <i {...stylex.props(styles.emphasis)}>every plan.</i>
          </h2>
          <p {...stylex.props(styles.text)}>
            Give each Space its own colors and tabs. Swipe with two fingers on the sidebar to switch.
          </p>
        </div>
        <Demo />
      </div>
    </section>
  );
}
