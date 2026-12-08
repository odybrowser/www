import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { getClip } from "@/lib/clips";
import { PREVIEWS } from "@/lib/features";
import { ui } from "@/styles/ui";
import { Previews } from "./Previews";
import { styles } from "./styles";

export function InsideOdy() {
  const previews = PREVIEWS.map((preview) => ({ ...preview, clip: getClip(preview.id) }));
  return (
    <section {...stylex.props(ui.column)}>
      <h2 {...stylex.props(styles.heading)}>Inside Ody</h2>
      <Previews previews={previews} />
      <Link {...stylex.props(styles.more)} href="/features/">
        Explore all features →
      </Link>
    </section>
  );
}
