import * as stylex from "@stylexjs/stylex";
import { type Row, tally } from "@/lib/inventory";
import { ui } from "@/styles/ui";
import { Count } from "./Count";
import { styles } from "./styles";

export function FeaturesHeader({ rows }: { rows: Row[] }) {
  const n = tally(rows);
  return (
    <header {...stylex.props(styles.head)}>
      <div>
        <span {...stylex.props(ui.label)}>Features</span>
        <h1 {...stylex.props(styles.title)}>
          Arc’s ideas,
          <br />
          <i>working in Ody.</i>
        </h1>
        <p {...stylex.props(ui.lede)}>
          Each one is checked on the live engine before it’s listed as working. Where Ody only has part of a feature,
          the card says what’s missing.
        </p>
      </div>
      <div {...stylex.props(styles.counts)}>
        <Count label="work today">{n.ok}</Count>
        <Count label="in part">{n.part}</Count>
        <Count label="not yet">{n.none}</Count>
      </div>
    </header>
  );
}
