import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/Footer";
import { ui } from "@/styles/ui";
import { Basics } from "./Basics";
import { FeatureFilms } from "./FeatureFilms";
import { Hero } from "./Hero";
import { Spaces } from "./Spaces";
import { gutter, ink, styles } from "./styles";

export function Home({ download }: { download: string }) {
  return (
    <main {...stylex.props(ink, gutter, styles.home)}>
      <Hero download={download} />
      <Spaces />
      <FeatureFilms />
      <Basics />
      <Footer download={download} style={ui.column} />
    </main>
  );
}
