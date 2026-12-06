import * as stylex from "@stylexjs/stylex";
import type { Chapter as ChapterData } from "@/lib/features";
import { ui } from "@/styles/ui";
import { chapter as section } from "../styles";
import { FeatureCard } from "./FeatureCard";
import { styles } from "./styles";

export function Chapter({ chapter }: { chapter: ChapterData }) {
  const { cards } = chapter;
  return (
    <section {...stylex.props(section.chapter)} id={chapter.id}>
      <span {...stylex.props(ui.label, section.label)}>{chapter.name}</span>
      <h2 {...stylex.props(section.title)}>{chapter.title}</h2>
      <div {...stylex.props(styles.grid)}>
        {cards.map((card, i) => (
          <FeatureCard
            key={card.id}
            card={card}
            chapter={chapter.name}
            // The first card is wide, and so is the last when it would otherwise sit alone in its row.
            wide={i === 0 || (cards.length % 2 === 0 && i === cards.length - 1)}
          />
        ))}
      </div>
    </section>
  );
}
