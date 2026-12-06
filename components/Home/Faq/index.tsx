import * as stylex from "@stylexjs/stylex";
import { ui } from "@/styles/ui";
import { Question } from "./Question";
import { styles } from "./styles";

export function Faq() {
  return (
    <section {...stylex.props(ui.sec, ui.column)} id="faq">
      <div {...stylex.props(styles.center)}>
        <span {...stylex.props(ui.label)}>Questions</span>
        <h2 {...stylex.props(ui.h2)}>Before you switch.</h2>
      </div>
      <div {...stylex.props(styles.faq)}>
        <Question ask="Can I bring my Arc Spaces and tabs over?" open>
          Not yet. Importing from Arc or any other browser isn’t built, so you’ll set Spaces up by hand for now.
        </Question>
        <Question ask="Is Ody made by The Browser Company?">
          No. Ody is an independent, open-source project and isn’t affiliated with The Browser Company.
        </Question>
        <Question ask="Does it have Arc Max or Sync?">
          No. None of Arc Max’s features are built, and there are no accounts: everything stays on your Mac.
        </Question>
      </div>
    </section>
  );
}
