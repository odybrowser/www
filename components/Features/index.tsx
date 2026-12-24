import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/Footer";
import { getClip } from "@/lib/clips";
import { DETAILS } from "@/lib/features";
import { groupSections, type Row } from "@/lib/inventory";
import { Explorer } from "./Explorer";
import { Guide } from "./Guide";
import { styles } from "./styles";

function entry(row: Row) {
  const detail = DETAILS[row.feature];
  if (!detail) return row;
  const clip = row.status === "ok" ? getClip(detail.caption ? `milos/${detail.id}` : detail.id) : null;
  return { ...row, detail, clip };
}

export function Features({ rows, download }: { rows: Row[]; download: string }) {
  const groups = groupSections(rows).map(({ name, rows }) => ({ name, entries: rows.map(entry) }));
  return (
    <main {...stylex.props(styles.page)}>
      <Explorer groups={groups}>
        <Guide rows={rows} />
      </Explorer>
      <div {...stylex.props(styles.wrap)}>
        <Footer download={download} style={styles.footer} />
      </div>
    </main>
  );
}
