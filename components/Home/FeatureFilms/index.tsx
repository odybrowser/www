"use client";

import * as stylex from "@stylexjs/stylex";
import { PREVIEWS } from "@/lib/features";
import { useFilmPlayback } from "../useFilmPlayback";
import { Film } from "./Film";
import { SailingRoute } from "./SailingRoute";
import { styles } from "./styles";

export function FeatureFilms() {
  const { section, toggle } = useFilmPlayback();
  return (
    <section id="feature-films" ref={section} aria-label="More ways to browse" {...stylex.props(styles.section)}>
      <SailingRoute />
      {PREVIEWS.map((preview) => (
        <Film key={preview.id} preview={preview} onToggle={toggle} />
      ))}
    </section>
  );
}
