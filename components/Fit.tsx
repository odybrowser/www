"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

/**
 * Scales a drawing made at `w` × `h` to the width of its column. The layout's
 * inline script sets the first scale while the page is still parsing.
 */
export function Fit({ w, h, className, children }: { w: number; h: number; className?: string; children: ReactNode }) {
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
      className={className ? `fit ${className}` : "fit"}
      style={{ aspectRatio: `${w} / ${h}` }}
      data-w={w}
      suppressHydrationWarning
    >
      <div className="fit-in" style={{ width: w, height: h }}>
        {children}
      </div>
    </div>
  );
}
