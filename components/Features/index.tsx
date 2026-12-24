import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/Footer";
import { getClip } from "@/lib/clips";
import { DETAILS } from "@/lib/features";
import type { Row } from "@/lib/inventory";
import { Explorer } from "./Explorer";
import { Guide } from "./Guide";
import { styles } from "./styles";

function entry(row: Row) {
  const detail = DETAILS[row.feature];
  if (!detail) return row;
  const clip = row.status === "ok" && detail.film ? getClip(detail.film) : null;
  return { ...row, detail, clip };
}

export function Features({ rows, download }: { rows: Row[]; download: string }) {
  return (
    <main {...stylex.props(styles.page)}>
      <Explorer entries={rows.map(entry)}>
        <Guide rows={rows} />
      </Explorer>
      <div {...stylex.props(styles.wrap)}>
        <Footer download={download} style={styles.footer} />
      </div>
    </main>
  );
}
