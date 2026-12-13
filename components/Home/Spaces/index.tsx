import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { styles } from "./styles";

export function Spaces() {
  return (
    <section id="spaces" {...stylex.props(styles.section)}>
      <div {...stylex.props(styles.copy, styles.transition)}>
        <h2 {...stylex.props(styles.title)}>
          A Space for <br />
          <i {...stylex.props(styles.emphasis)}>every plan.</i>
        </h2>
        <p {...stylex.props(styles.text)}>
          Give each Space its own tabs and profile. Switch with a two-finger swipe on the sidebar.
        </p>
        <Link {...stylex.props(styles.link)} href="/features/">
          Explore all features <span aria-hidden="true">→</span>
        </Link>
      </div>
      <picture {...stylex.props(styles.browser, styles.transition)}>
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
          alt="Ody’s Weekend Space with four Favorites, pinned trip notes and a guide to Milos."
        />
      </picture>
    </section>
  );
}
