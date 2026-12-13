"use client";

import * as stylex from "@stylexjs/stylex";
import { PREVIEWS } from "@/lib/features";
import { Film } from "./Film";
import { styles } from "./styles";
import { useFilmPlayback } from "./useFilmPlayback";

export function FeatureFilms() {
  const { section, toggle } = useFilmPlayback();
  return (
    <section ref={section} aria-label="More ways to browse" {...stylex.props(styles.section)}>
      {PREVIEWS.map((preview) => (
        <Film key={preview.id} preview={preview} onToggle={toggle} />
      ))}
    </section>
  );
}
