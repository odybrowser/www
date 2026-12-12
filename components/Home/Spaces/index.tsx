import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { styles } from "./styles";

export function Spaces() {
  return (
    <section id="spaces" {...stylex.props(styles.section)}>
      <div {...stylex.props(styles.copy)}>
        <h2 {...stylex.props(styles.title)}>
          A Space for <br />
          <i {...stylex.props(styles.emphasis)}>every plan.</i>
        </h2>
        <p {...stylex.props(styles.text)}>
          Ody is a Mac browser with separate Spaces for work and weekends. Swipe to switch between them.
        </p>
        <Link {...stylex.props(styles.link)} href="/features/">
          Explore all features <span aria-hidden="true">→</span>
        </Link>
      </div>
      <picture {...stylex.props(styles.browser)}>
        <source
          media="(max-width: 780px), (orientation: portrait)"
          srcSet="/hero/weekend-narrow.webp"
          width={1316}
          height={1128}
        />
        <img
          {...stylex.props(styles.window)}
          src="/hero/weekend.webp"
          width={2040}
          height={1226}
          loading="lazy"
          alt="Ody’s Weekend Space with four Favorites, pinned trip notes and a guide to Milos."
        />
      </picture>
    </section>
  );
}
