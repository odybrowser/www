"use client";

import * as stylex from "@stylexjs/stylex";
import { createContext, type ReactNode, useContext, useEffect, useId, useState } from "react";
import { styles } from "./styles";
import { evening, morning, storageKey } from "./theme";

const options = ["light", "dark", "automatic"] as const;
type Mode = (typeof options)[number];
const Appearance = createContext<{ mode: Mode; choose: (mode: Mode) => void } | null>(null);

function readMode(): Mode {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return "automatic";
}

let targetTheme: "light" | "dark";

function apply(theme: typeof targetTheme) {
  targetTheme = theme;
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  const update = () => {
    root.dataset.theme = targetTheme;
  };
  if (document.startViewTransition && !document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(update);
  } else {
    update();
  }
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    const sync = (event?: StorageEvent) => {
      if (!event?.key || event.key === storageKey) setMode(readMode());
    };
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!mode) return;
    if (mode !== "automatic") return apply(mode);

    let timer: number;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      const hour = now.getHours();
      const day = hour >= morning && hour < evening;
      const next = new Date(now);
      if (hour >= evening) next.setDate(next.getDate() + 1);
      next.setHours(day ? evening : morning, 0, 0, 0);
      timer = window.setTimeout(refresh, next.getTime() - now.getTime());
      apply(day ? "light" : "dark");
    }

    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [mode]);

  function choose(value: Mode) {
    setMode(value);
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // Keep the choice for this tab when storage is disabled.
    }
  }

  return <Appearance.Provider value={{ mode: mode ?? "automatic", choose }}>{children}</Appearance.Provider>;
}

export function AppearanceControl() {
  const name = useId();
  const appearance = useContext(Appearance);
  if (!appearance) return null;
  return (
    <div {...stylex.props(styles.row)}>
      <span id={name}>Appearance</span>
      <fieldset
        aria-labelledby={name}
        aria-description={`Auto uses light from ${morning} AM to ${evening - 12} PM local time.`}
        {...stylex.props(styles.control)}
      >
        {options.map((value) => (
          <label key={value} {...stylex.props(styles.option, appearance.mode === value && styles.selected)}>
            <input
              type="radio"
              name={name}
              value={value}
              checked={appearance.mode === value}
              onChange={() => appearance.choose(value)}
              {...stylex.props(styles.input)}
            />
            {value === "automatic" ? "Auto" : value}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
