"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

/**
 * Scales a drawing made at `w` × `h` to the width of its column. The layout's
 * inline script sets the first scale while the page is still parsing.
 * `open` lets shadows fall outside the drawing.
 */
export function Fit({ w, h, open, children }: { w: number; h: number; open?: boolean; children: ReactNode }) {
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
  return (
    <div
      ref={ref}
      className={open ? "fit spill" : "fit"}
      style={{ aspectRatio: `${w} / ${h}` }}
      data-w={w}
      suppressHydrationWarning
    >
      <div className="fit-in" style={{ width: w, height: h }} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
