import * as stylex from "@stylexjs/stylex";
import { ui } from "@/styles/ui";
import { styles } from "./styles";

export function Copy({ download }: { download: string }) {
  return (
    <div {...stylex.props(styles.copy)}>
      <h1 {...stylex.props(styles.title)}>
        Sail the <i {...stylex.props(styles.web)}>web.</i>
      </h1>
      <p {...stylex.props(styles.description)}>
        <strong {...stylex.props(styles.product)}>Ody is a Mac browser</strong> that lets you swipe between work and
        personal accounts in one window.
      </p>
      <a {...stylex.props(ui.btn, styles.action)} href={download}>
        <svg width="1em" height="1.17em" viewBox="0 0 24 28" fill="currentColor" aria-hidden="true">
          <path d="M12 6.5C11.7 3.4 14.8.3 17.9 0c.2 3.1-2.6 6.4-5.9 6.5ZM22 9.4a6.4 6.4 0 0 0-5.3-2.9c-2 0-3.4 1.2-4.6 1.2S9.3 6.6 7.6 6.6C3.9 6.6 1 9.8 1 14.4c0 5.3 4.2 13 7.3 13 1.6 0 2.4-1 4.3-1s2.7 1 4.3 1c2.5 0 5-4.3 6.1-7.3a6 6 0 0 1-1-10.7Z" />
        </svg>
        Download for Mac
      </a>
    </div>
  );
}
