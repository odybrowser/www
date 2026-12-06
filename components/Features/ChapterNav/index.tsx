import * as stylex from "@stylexjs/stylex";
import { CHAPTERS } from "@/lib/features";
import { styles } from "./styles";

/** Links to each chapter, kept at the top of the window while the page scrolls. */
export function ChapterNav() {
  return (
    <nav {...stylex.props(styles.jump)}>
      {CHAPTERS.map((chapter) => (
        <a key={chapter.id} {...stylex.props(styles.link)} href={`#${chapter.id}`}>
          {chapter.name}
        </a>
      ))}
      <a {...stylex.props(styles.link)} href="#everything">
        Everything else
      </a>
    </nav>
  );
}
