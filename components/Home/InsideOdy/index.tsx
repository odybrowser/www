import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { ui } from "@/styles/ui";
import { Previews } from "./Previews";
import { styles } from "./styles";

export function InsideOdy({ clips }: { clips: string[] }) {
  return (
    <section {...stylex.props(ui.column)}>
      <h2 {...stylex.props(styles.heading)}>Inside Ody</h2>
      <Previews clips={clips} />
      <Link {...stylex.props(styles.more)} href="/features/">
        Explore all features →
      </Link>
    </section>
  );
}
