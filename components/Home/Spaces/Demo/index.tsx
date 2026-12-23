"use client";

import * as stylex from "@stylexjs/stylex";
import { useCallback, useState } from "react";
import { Picker } from "../Picker";
import { Sidebar, spaces } from "../Sidebar";
import { palette, type Theme, theme } from "../theme";
import { styles } from "./styles";
import { useIntro } from "./useIntro";
import { useSwipe } from "./useSwipe";

const initial = [theme(216), theme(5, 0.78), { ...theme(126, 0.7), intensity: 40 }];

export function Demo() {
  const [active, setActive] = useState(0);
  const [themes, setThemes] = useState(initial);
  const change = useCallback(
    (patch: Partial<Theme>) => {
      setThemes((current) => current.map((item, i) => (i === active ? { ...item, ...patch } : item)));
    },
    [active],
  );
  const rotate = useCallback((degrees: number) => change({ hue: (initial[0].hue + degrees) % 360 }), [change]);
  const { demo, stop, demonstrating } = useIntro(rotate);
  const switchBy = useCallback(
    (direction: number) => {
      stop();
      setActive((index) => (index + direction + spaces.length) % spaces.length);
    },
    [stop],
  );
  const swipe = useSwipe(switchBy);

  return (
    <div {...stylex.props(styles.demo)} ref={demo} onPointerDownCapture={stop} onFocusCapture={stop}>
      <div {...stylex.props(styles.stack)} {...swipe}>
        {spaces.map((space, i) => {
          const depth = (i - active + spaces.length) % spaces.length;
          const { gradient, ink } = palette(themes[i]);
          return (
            <button
              key={space.name}
              type="button"
              aria-label={depth ? `Show ${space.name} Space` : `${space.name} Space, switch to next Space`}
              aria-pressed={!depth}
              onClick={() => switchBy(depth || 1)}
              {...stylex.props(
                styles.card,
                styles.tint(gradient, ink),
                themes[i].grain && styles.grain,
                depth === 1 && styles.middle,
                depth === 2 && styles.back,
              )}
            >
              <Sidebar space={space} />
            </button>
          );
        })}
      </div>
      <Picker demonstrating={demonstrating} name={spaces[active].name} theme={themes[active]} change={change} />
    </div>
  );
}
