import * as stylex from "@stylexjs/stylex";
import type { Card } from "@/lib/features";
import { ui } from "@/styles/ui";
import { Chip } from "../../Chip";
import { Media } from "./Media";
import { styles } from "./styles";

export function FeatureCard({ card, chapter, wide }: { card: Card; chapter: string; wide: boolean }) {
  return (
    <article {...stylex.props(styles.card, wide && styles.cardWide)} id={card.id}>
      <div>
        <div {...stylex.props(styles.head)}>
          <span {...stylex.props(ui.label)}>{chapter}</span>
          <Chip status={card.status} />
        </div>
        <h3 {...stylex.props(styles.title, wide && styles.titleWide)}>{card.title}</h3>
        <p {...stylex.props(styles.text, wide && styles.textWide)}>{card.text}</p>
        {card.note && <div {...stylex.props(styles.note)}>{card.note}</div>}
      </div>
      <div {...stylex.props(styles.visual, wide && styles.visualWide)}>
        <Media id={card.id} />
      </div>
    </article>
  );
}
