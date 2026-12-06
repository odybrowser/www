import * as stylex from "@stylexjs/stylex";
import { REPO } from "@/lib/site";
import { ui } from "@/styles/ui";
import { styles } from "./styles";

export function Copy({ download }: { download: string }) {
  return (
    <div {...stylex.props(styles.copy)}>
      <h1 {...stylex.props(styles.title)}>
        A space for work.
        <br />
        <i>A space for you.</i>
      </h1>
      <p {...stylex.props(styles.text)}>
        A Mac browser with a place for your tabs, your links, and whatever’s playing.
      </p>
      <div {...stylex.props(styles.actions)}>
        <a {...stylex.props(ui.btn, styles.action)} href={download}>
          Download for Mac
        </a>
        <a {...stylex.props(ui.btn, ui.btnLight, styles.action)} href={REPO}>
          View on GitHub
        </a>
      </div>
    </div>
  );
}
