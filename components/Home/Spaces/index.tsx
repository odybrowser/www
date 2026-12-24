import * as stylex from "@stylexjs/stylex";
import { Demo } from "./Demo";
import { Preview } from "./Preview";
import { styles } from "./styles";

export function Spaces() {
  return (
    <section id="spaces" {...stylex.props(styles.section)}>
      <Preview />
      <div {...stylex.props(styles.showcase)}>
        <div {...stylex.props(styles.copy)}>
          <h2 {...stylex.props(styles.title)}>
            A Space for <br />
            <i {...stylex.props(styles.emphasis)}>every plan.</i>
          </h2>
          <p {...stylex.props(styles.text)}>
            Give each Space its own colors and tabs. Swipe with two fingers on the sidebar to switch.
          </p>
        </div>
        <Demo />
      </div>
    </section>
  );
}
