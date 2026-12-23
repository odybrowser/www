export type Theme = {
  hue: number;
  radius: number;
  colors: number;
  intensity: number;
  grain: boolean;
  appearance: "Auto" | "Light" | "Dark";
};

export function theme(hue: number, radius = 0.54): Theme {
  return { hue, radius, colors: 3, intensity: 80, grain: true, appearance: "Auto" };
}

export function palette({ hue, radius, intensity, appearance, colors }: Theme) {
  const lightness = 27 + radius * 50;
  const light =
    appearance === "Light" ||
    (appearance === "Auto" && (lightness > 60 || (hue >= 43 && hue <= 182 && lightness > 40)));
  const base = appearance === "Dark" ? lightness * 0.62 : appearance === "Light" ? 50 + lightness * 0.48 : lightness;
  const color = (angle: number, offset = 0) => `hsl(${angle} ${intensity}% ${base + offset}%)`;
  // The three-color preset in Ody uses neighbors 40 degrees either side of the key.
  const key = color(hue);
  const top = colors > 1 ? color(hue + 40, 4) : key;
  const bottom = colors > 2 ? color(hue - 40, -6) : key;
  return {
    key,
    top,
    bottom,
    ink: light ? "#14233c" : "#fff",
    gradient: `linear-gradient(165deg, color-mix(in srgb, ${top} 65%, ${key}), ${key} 43%, color-mix(in srgb, ${bottom} 73%, ${key}))`,
  };
}
