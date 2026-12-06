import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import type { Release } from "@/lib/release";
import { ui } from "@/styles/ui";
import { DownloadHeader } from "./DownloadHeader";
import { FirstOpen } from "./FirstOpen";

export function Download({ release }: { release: Release | null }) {
  return (
    <main {...stylex.props(ui.wrap)}>
      <Nav />
      <DownloadHeader release={release} />
      <FirstOpen />
      <Footer />
    </main>
  );
}
