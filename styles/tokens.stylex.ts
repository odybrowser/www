import * as stylex from "@stylexjs/stylex";

export const color = stylex.defineVars({
  ink: "light-dark(#16161d, #fff9ed)",
  ink2: "light-dark(#5f5d6b, #b5cae4)",
  paper: "light-dark(#faf9f6, #061c39)",
  navy: "light-dark(#001b42, #fff9ed)",
  blue: "light-dark(#2455b5, #93cfff)",
  link: "light-dark(#065ec8, #93cfff)",
  divider: "light-dark(#b7cce4, #324e72)",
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
