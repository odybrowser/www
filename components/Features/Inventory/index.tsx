import * as stylex from "@stylexjs/stylex";
import { groupSections, type Row } from "@/lib/inventory";
import { INVENTORY } from "@/lib/site";
import { ui } from "@/styles/ui";
import { chapter } from "../styles";
import { InventorySection } from "./InventorySection";
import { styles } from "./styles";

/** Every row of the feature inventory, by section, in two columns. */
export function Inventory({ rows }: { rows: Row[] }) {
  const sections = groupSections(rows).map((section) => <InventorySection key={section.name} {...section} />);
  const half = Math.ceil(sections.length / 2);
  return (
    <section {...stylex.props(chapter.chapter)} id="everything">
      <span {...stylex.props(ui.label, chapter.label)}>Everything else</span>
      <h2 {...stylex.props(chapter.title)}>All {rows.length} of Arc’s features, row by row.</h2>
      <p {...stylex.props(ui.lede, styles.lede)}>
        This list is read from the{" "}
        <a {...stylex.props(styles.link)} href={INVENTORY}>
          feature inventory
        </a>{" "}
        in the Ody repository each time the site is built.
      </p>
      <div {...stylex.props(styles.rest)}>
        <div>{sections.slice(0, half)}</div>
        <div>{sections.slice(half)}</div>
      </div>
    </section>
  );
}
