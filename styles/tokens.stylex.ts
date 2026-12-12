import * as stylex from "@stylexjs/stylex";

export const color = stylex.defineVars({
  ink: "#16161d",
  ink2: "#5f5d6b",
  paper: "#faf9f6",
  paper2: "#ece8de",
  rule: "#e1ddd2",
  ok: "#2f7d52",
  part: "#d79b3a",
  none: "#d8d1c2",
});

export const font = stylex.defineVars({
  serif: 'var(--font-serif), ui-serif, "New York", Georgia, serif',
  display: 'Baskerville, "Baskerville Old Face", "Times New Roman", serif',
  sans: "var(--font-sans), -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  mono: 'ui-monospace, "SF Mono", Menlo, monospace',
});

export const space = stylex.defineVars({
  gutter: "clamp(20px, 5.3vw, 64px)",
});

/** The home page is drawn at 1440 wide and scales down with the window: `u` is 1% of that width. */
export const home = stylex.defineVars({
  u: "min(1vw, 14.4px)",
  edge: "max(16px, calc(5.2 * min(1vw, 14.4px)))",
});

export const media = stylex.defineConsts({
  calm: "@media (prefers-reduced-motion: reduce)",
  portrait: "@media (max-width: 560px), (orientation: portrait)",
  landscapePhone: "@media (min-width: 561px) and (max-width: 780px) and (orientation: landscape)",
  stacked: "@media (max-width: 780px), (orientation: portrait)",
  phone: "@media (max-width: 820px)",
  narrow: "@media (max-width: 800px)",
  compact: "@media (max-width: 700px)",
});
