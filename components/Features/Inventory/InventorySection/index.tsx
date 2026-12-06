import * as stylex from "@stylexjs/stylex";
import { type Row, tally } from "@/lib/inventory";
import { Chip } from "../../Chip";
import { fill, styles } from "./styles";

/** One section of the inventory, folded, with a bar of how much of it works. */
export function InventorySection({ name, rows }: { name: string; rows: Row[] }) {
  const n = tally(rows);
  return (
    <details {...stylex.props(styles.section)}>
      <summary {...stylex.props(styles.head)}>
        <span>{name.replace(/:.*/, "")}</span>
        <span {...stylex.props(styles.bar)}>
          {(["ok", "part", "none"] as const).map(
            (status) => n[status] > 0 && <i key={status} {...stylex.props(styles.barPart(n[status]), fill[status])} />,
          )}
        </span>
        <small {...stylex.props(styles.tally)}>
          {n.ok}/{rows.length}
        </small>
      </summary>
      <ul {...stylex.props(styles.rows)}>
        {rows.map((row) => (
          <li key={row.feature} {...stylex.props(styles.row)}>
            <span>
              {row.feature}
              {row.note && <small {...stylex.props(styles.note)}>{row.note}</small>}
            </span>
            <Chip status={row.status} small />
          </li>
        ))}
      </ul>
    </details>
  );
}
