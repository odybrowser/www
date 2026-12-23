import * as stylex from "@stylexjs/stylex";
import type { KeyboardEvent, PointerEvent } from "react";
import { palette, type Theme } from "../theme";
import { styles } from "./styles";

// Offset the wheel so the blue handle starts on the left, clear of the other stops.
const rotation = 50;
const presets = {
  Blue: 216,
  Violet: 263,
  Pink: 324,
  Coral: 4,
  Orange: 27,
  Gold: 46,
  Lime: 83,
  Green: 143,
  Teal: 179,
};

const appearanceIcons = {
  Auto: "M9 4q0 8 7 9-7 1-7 9-1-8-7-9 6-1 7-9ZM18 1q0 5 4 6-4 1-4 6-1-5-5-6 4-1 5-6Z",
  Light:
    "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
  Dark: "M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14Z",
};

type Props = {
  theme: Theme;
  demonstrating: boolean;
  name: string;
  change: (patch: Partial<Theme>) => void;
};

export function Picker({ theme, name, change, demonstrating }: Props) {
  const { key, top, bottom } = palette(theme);
  const { hue, radius, colors } = theme;

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;
    const pad = event.currentTarget;
    if (event.type === "pointerdown" && event.button === 0) pad.setPointerCapture(event.pointerId);
    if (!pad.hasPointerCapture(event.pointerId)) return;
    const rect = pad.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    change({
      hue: ((Math.atan2(y, x) * 180) / Math.PI + rotation + 360) % 360,
      radius: Math.min(1, Math.hypot(x, y) / 0.41),
    });
  }

  function adjust(event: KeyboardEvent) {
    const step = event.key === "ArrowLeft" || event.key === "ArrowDown" ? -1 : 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") change({ hue: (hue + step * 5 + 360) % 360 });
    else if (event.key === "ArrowUp" || event.key === "ArrowDown")
      change({ radius: Math.max(0, Math.min(1, radius + step * 0.05)) });
    else return;
    event.preventDefault();
  }

  return (
    <fieldset aria-label={`${name} theme`} {...stylex.props(styles.panel)}>
      <div {...stylex.props(styles.row)}>
        {(["Auto", "Light", "Dark"] as const).map((appearance) => (
          <button
            type="button"
            key={appearance}
            aria-label={`${appearance} appearance`}
            aria-pressed={theme.appearance === appearance}
            onClick={() => change({ appearance })}
            {...stylex.props(styles.button, theme.appearance === appearance && styles.selected)}
          >
            <svg
              width="65%"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d={appearanceIcons[appearance]} />
            </svg>
          </button>
        ))}
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Theme color"
        aria-description="Left and right change hue. Up and down change lightness."
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(hue)}
        aria-valuetext={`Hue ${Math.round(hue)} degrees, brightness ${Math.round(radius * 100)}%`}
        onKeyDown={adjust}
        onPointerDown={drag}
        onPointerMove={drag}
        {...stylex.props(styles.pad)}
      >
        {[key, top, bottom].slice(0, colors).map((color, i) => {
          const radians = ((hue - rotation + [0, 135, -135][i]) * Math.PI) / 180;
          const distance = i === 0 ? radius : Math.max(0.58, radius);
          const coordinate = (unit: number) => `${(50 + 41 * distance * unit).toFixed(3)}%`;
          return (
            <span
              key={i}
              {...stylex.props(
                styles.knob,
                i === 0 && styles.primary,
                styles.position(color, coordinate(Math.cos(radians)), coordinate(Math.sin(radians))),
              )}
            >
              {i === 0 && demonstrating && (
                <svg aria-hidden="true" viewBox="0 0 22 30" {...stylex.props(styles.pointer)}>
                  <path
                    d="M2 2v24l6-6 4 8 4-2-4-8h8Z"
                    fill="#111"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          );
        })}
      </div>
      <div {...stylex.props(styles.row)}>
        <button
          type="button"
          aria-label="Remove color"
          disabled={colors === 1}
          onClick={() => change({ colors: colors - 1 })}
          {...stylex.props(styles.button)}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Add color"
          disabled={colors === 3}
          onClick={() => change({ colors: colors + 1 })}
          {...stylex.props(styles.button)}
        >
          +
        </button>
      </div>
      <div {...stylex.props(styles.swatches)}>
        {Object.entries(presets).map(([label, value]) => (
          <button
            key={label}
            type="button"
            aria-label={`${label} preset`}
            onClick={() => change({ hue: value, radius: 0.54, colors: 3 })}
            {...stylex.props(styles.swatch)}
          >
            <span {...stylex.props(styles.dot(`hsl(${value} 88% 64%)`))} />
          </button>
        ))}
      </div>
      <div {...stylex.props(styles.footer)}>
        <div {...stylex.props(styles.wave)}>
          <svg viewBox="0 0 150 20" width="100%" aria-hidden="true">
            <path d="M0 10q12.5 12 25 0t25 0 25 0 25 0 25 0 25 0" fill="none" stroke={key} strokeWidth="3" />
          </svg>
          <input
            type="range"
            aria-label="Color intensity"
            value={theme.intensity}
            onChange={(event) => change({ intensity: event.target.valueAsNumber })}
            {...stylex.props(styles.range)}
          />
        </div>
        <button
          type="button"
          aria-label="Grain texture"
          aria-pressed={theme.grain}
          onClick={() => change({ grain: !theme.grain })}
          {...stylex.props(styles.texture, theme.grain && styles.grain)}
        />
      </div>
    </fieldset>
  );
}
