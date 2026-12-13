import { useCallback, useEffect, useRef } from "react";

const startRatio = 0.58;
const pauseRatio = 0.37;
const manualPauseRatio = 0.08;

export function useFilmPlayback() {
  const section = useRef<HTMLElement>(null);
  const active = useRef<{ video: HTMLVideoElement; manual: boolean } | null>(null);
  const paused = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const play = useCallback((video: HTMLVideoElement, manual: boolean) => {
    clearTimeout(timer.current);
    active.current?.video.pause();
    active.current = { video, manual };
    paused.current = false;
    void video.play().catch((error: DOMException) => {
      // Autoplay can be blocked even with sound off. Wait for an explicit play request.
      if (error.name !== "AbortError" && active.current?.video === video) paused.current = true;
    });
  }, []);

  const toggle = useCallback(
    (video: HTMLVideoElement) => {
      if (video.paused) {
        play(video, true);
      } else {
        paused.current = true;
        video.pause();
      }
    },
    [play],
  );

  useEffect(() => {
    if (!section.current) return;
    const videos = Array.from(section.current.querySelectorAll("video"));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const visibility = new Map<HTMLVideoElement, number>();
    const visible = (video: HTMLVideoElement) => visibility.get(video) ?? 0;

    function next() {
      clearTimeout(timer.current);
      if (document.hidden || motion.matches || paused.current || active.current?.video.paused === false) return;
      const candidate = videos
        .filter((video) => !video.ended && !video.error && visible(video) >= startRatio)
        .sort((a, b) => visible(b) - visible(a))[0];
      if (candidate) timer.current = window.setTimeout(() => play(candidate, false), 400);
    }

    function onVisibilityChange() {
      if (document.hidden || motion.matches) active.current?.video.pause();
      next();
    }

    function onKeyDown(event: KeyboardEvent) {
      const video = active.current?.video;
      if (event.key === "Escape" && video && !video.paused) toggle(video);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          visibility.set(target as HTMLVideoElement, intersectionRatio);
        }
        const current = active.current;
        if (current && visible(current.video) < (current.manual ? manualPauseRatio : pauseRatio)) current.video.pause();
        next();
      },
      { threshold: [0, manualPauseRatio, pauseRatio, startRatio, 0.75, 1] },
    );

    for (const video of videos) {
      observer.observe(video);
      video.addEventListener("ended", next);
    }
    motion.addEventListener("change", onVisibilityChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer.current);
      observer.disconnect();
      active.current?.video.pause();
      for (const video of videos) video.removeEventListener("ended", next);
      motion.removeEventListener("change", onVisibilityChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [play, toggle]);

  return { section, toggle };
}
