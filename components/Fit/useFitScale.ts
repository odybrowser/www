import { useLayoutEffect, useRef } from "react";

/** Keeps `--z` on the returned element at its width over `w`. */
export function useFitScale(w: number) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => el.style.setProperty("--z", String(el.clientWidth / w));
    set();
    const observer = new ResizeObserver(set);
    observer.observe(el);
    return () => observer.disconnect();
  }, [w]);
  return ref;
}
