import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/Footer";
import { ui } from "@/styles/ui";
import { Hero } from "./Hero";
import { InsideOdy } from "./InsideOdy";
import { gutter, ink, styles } from "./styles";

/** `clips` lists the previews that have a recording. */
export function Home({ download, clips }: { download: string; clips: string[] }) {
  return (
    <main {...stylex.props(ink, gutter, styles.home)}>
      <Hero download={download} />
      <InsideOdy clips={clips} />
      <Footer download={download} style={ui.column} />
    </main>
  );
}
