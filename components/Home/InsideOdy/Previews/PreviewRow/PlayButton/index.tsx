import * as stylex from "@stylexjs/stylex";
import { styles } from "./styles";

export function PlayButton({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button type="button" {...stylex.props(styles.play)} aria-pressed={on} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true" {...stylex.props(styles.icon)}>
        <circle cx="12" cy="12" r="11.5" {...stylex.props(styles.ring)} />
        {on ? <rect x="8" y="8" width="8" height="8" rx="1" /> : <path d="M9.5 7.5 17 12l-7.5 4.5Z" />}
      </svg>
      {on ? "Stop preview" : "Play preview"}
    </button>
  );
}
