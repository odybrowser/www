"use client";

import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { font } from "@/styles/tokens.stylex";

// Drawings of the app are set in the Mac's own fonts, not the site's.
const mac = stylex.createTheme(font, {
  sans: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  serif: "Georgia, serif",
});

const styles = stylex.create({
  fit: (aspectRatio: string) => ({
    position: "relative",
    overflow: "hidden",
    aspectRatio,
  }),
  spill: {
    overflow: "visible",
  },
  drawing: (width: number, height: number) => ({
    position: "absolute",
    left: 0,
    top: 0,
    width,
    height,
    transformOrigin: "0 0",
    transform: "scale(var(--z, 1))",
  }),
});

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
      {...stylex.props(styles.fit(`${w} / ${h}`), open && styles.spill)}
      data-w={w}
      suppressHydrationWarning
    >
      <div {...stylex.props(mac, styles.drawing(w, h))} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
