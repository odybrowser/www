"use client";

import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { mac, styles } from "./styles";
import { useFitScale } from "./useFitScale";

/**
 * Scales a drawing made at `w` × `h` to the width of its column. The layout's
 * inline script sets the first scale while the page is still parsing.
 * `open` lets shadows fall outside the drawing.
 */
export function Fit({ w, h, open, children }: { w: number; h: number; open?: boolean; children: ReactNode }) {
  const ref = useFitScale(w);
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
