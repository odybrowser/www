import * as stylex from "@stylexjs/stylex";
import { ui } from "@/styles/ui";
import { styles } from "./styles";

export function Copy({ download }: { download: string }) {
  return (
    <div {...stylex.props(styles.copy)}>
      <h1 {...stylex.props(styles.title)}>
        Sail the <i {...stylex.props(styles.web)}>web.</i>
      </h1>
      <p {...stylex.props(styles.description)}>A Mac browser for work and everything after.</p>
      <div {...stylex.props(styles.actions)}>
        <button
          type="button"
          aria-label="Website appearance"
          popoverTarget="home-menu"
          {...stylex.props(styles.appearance)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              {...stylex.props(styles.sun)}
              d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0"
            />
            <path {...stylex.props(styles.moon)} d="M20.5 14A9 9 0 0 1 10 3.5a9 9 0 1 0 10.5 10.5ZM17 3v5m-2.5-2.5h5" />
          </svg>
        </button>
        <a {...stylex.props(ui.btn, styles.action)} href={download}>
          <svg width="1em" height="1.17em" viewBox="0 0 24 28" fill="currentColor" aria-hidden="true">
            <path d="M12 6.5C11.7 3.4 14.8.3 17.9 0c.2 3.1-2.6 6.4-5.9 6.5ZM22 9.4a6.4 6.4 0 0 0-5.3-2.9c-2 0-3.4 1.2-4.6 1.2S9.3 6.6 7.6 6.6C3.9 6.6 1 9.8 1 14.4c0 5.3 4.2 13 7.3 13 1.6 0 2.4-1 4.3-1s2.7 1 4.3 1c2.5 0 5-4.3 6.1-7.3a6 6 0 0 1-1-10.7Z" />
          </svg>
          Download for Mac
        </a>
      </div>
    </div>
  );
}
