import type { ComponentProps } from "react";
import type { ClipAsset } from "@/lib/clips";

export function Recording({ clip, loop = true, ...props }: ComponentProps<"video"> & { clip: ClipAsset }) {
  // Older MP4-only clips need the time fragment for Safari to paint their first frame.
  const mp4 = clip.poster ? clip.mp4 : `${clip.mp4}#t=0.001`;
  return (
    <video
      {...props}
      {...{ loading: "lazy" }}
      muted
      loop={loop}
      playsInline
      poster={clip.poster}
      preload={clip.poster ? "none" : "metadata"}
    >
      {clip.webm && <source src={clip.webm} type='video/webm; codecs="vp9"' />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
