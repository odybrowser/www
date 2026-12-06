import * as stylex from "@stylexjs/stylex";
import { ui } from "@/styles/ui";
import { Step } from "./Step";
import { styles } from "./styles";

/** How to get past Gatekeeper the first time, while Ody isn't notarized. */
export function FirstOpen() {
  return (
    <section {...stylex.props(ui.sec, styles.firstOpen)}>
      <span {...stylex.props(ui.label)}>The first time</span>
      <h2 {...stylex.props(ui.h2)}>Opening Ody</h2>
      <p {...stylex.props(ui.lede)}>
        Ody isn’t notarized by Apple yet, so macOS stops it the first time. You allow it once and it opens normally from
        then on.
      </p>
      <ol {...stylex.props(styles.steps)}>
        <Step title="Drag Ody to Applications.">
          Open the downloaded file and drag Ody onto the Applications folder next to it.
        </Step>
        <Step title="Open Ody once.">
          macOS says it can’t verify Ody and doesn’t open it. Close that message with Done.
        </Step>
        <Step title="Choose Open Anyway.">
          In System Settings ▸ Privacy & Security, scroll to Security, click Open Anyway next to Ody and confirm.
        </Step>
      </ol>
    </section>
  );
}
