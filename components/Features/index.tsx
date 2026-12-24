import { Footer } from "@/components/Footer";
import { type ClipAsset, getClip } from "@/lib/clips";
import type { Row } from "@/lib/inventory";
import { catalog } from "./catalog";
import { Explorer } from "./Explorer";
import "./guide.css";

const films = [
  "basics/shift",
  "basics/option",
  "basics/command",
  "basics/click",
  "milos/split-view",
  "milos/picture-in-picture",
  "mini-player",
  "import",
];

export function Features({ rows, download }: { rows: Row[]; download: string }) {
  const clips: Record<string, ClipAsset> = {};
  for (const id of films) {
    const clip = getClip(id);
    if (clip) clips[id] = clip;
  }
  return (
    <main className="feature-page">
      <div className="feature-guide">
        <Explorer groups={catalog(rows)} clips={clips} download={download} />
      </div>
      <Footer download={download} />
    </main>
  );
}
