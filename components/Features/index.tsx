import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { CHAPTERS } from "@/lib/features";
import type { Row } from "@/lib/inventory";
import { ui } from "@/styles/ui";
import { Chapter } from "./Chapter";
import { ChapterNav } from "./ChapterNav";
import { FeaturesHeader } from "./FeaturesHeader";
import { Inventory } from "./Inventory";

export function Features({ rows }: { rows: Row[] }) {
  return (
    <main {...stylex.props(ui.wrap)}>
      <Nav current="features" />
      <FeaturesHeader rows={rows} />
      <ChapterNav />
      {CHAPTERS.map((chapter) => (
        <Chapter key={chapter.id} chapter={chapter} />
      ))}
      <Inventory rows={rows} />
      <Footer />
    </main>
  );
}
