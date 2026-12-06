import { useEffect, useRef } from "react";

/** Plays the returned video while `playing`, and rewinds it when stopped. */
export function useClipPlayback(playing: boolean) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing) {
      void video.play();
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [playing]);
  return ref;
}
