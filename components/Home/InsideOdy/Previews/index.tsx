"use client";

import { PREVIEWS } from "@/lib/features";
import { PreviewRow } from "./PreviewRow";
import { usePreviewPlayback } from "./usePreviewPlayback";

/** `clips` lists the features that have a recording, which then plays in place of the drawing. */
export function Previews({ clips }: { clips: string[] }) {
  const { playing, done, hover, leave, toggle } = usePreviewPlayback();
  return PREVIEWS.map((preview, i) => (
    <PreviewRow
      key={preview.id}
      preview={preview}
      flip={i % 2 === 1}
      clip={clips.includes(preview.id)}
      on={playing === i}
      done={playing === i ? done : true}
      onHover={() => hover(i)}
      onLeave={() => leave(i)}
      onToggle={() => toggle(i)}
    />
  ));
}
