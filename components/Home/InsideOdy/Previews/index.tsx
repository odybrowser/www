"use client";

import type { ClipAsset } from "@/lib/clips";
import type { PREVIEWS } from "@/lib/features";
import { PreviewRow } from "./PreviewRow";
import { usePreviewPlayback } from "./usePreviewPlayback";

type Preview = (typeof PREVIEWS)[number] & { clip: ClipAsset | null };

export function Previews({ previews }: { previews: Preview[] }) {
  const { playing, done, hover, leave, toggle } = usePreviewPlayback();
  return previews.map((preview, i) => (
    <PreviewRow
      key={preview.id}
      preview={preview}
      flip={i % 2 === 1}
      clip={preview.clip}
      on={playing === i}
      done={playing === i ? done : true}
      onHover={() => hover(i)}
      onLeave={() => leave(i)}
      onToggle={() => toggle(i)}
    />
  ));
}
