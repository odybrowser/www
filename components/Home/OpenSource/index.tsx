import * as stylex from "@stylexjs/stylex";
import { REPO } from "@/lib/site";
import { ui } from "@/styles/ui";
import { Command } from "./Command";
import { Layer } from "./Layer";
import { styles } from "./styles";

const VALUES = ["Free and open source", "No account", "Native SwiftUI and AppKit", "Chrome extensions"];

export function OpenSource() {
  return (
    <section {...stylex.props(ui.sec, ui.column)}>
      <div {...stylex.props(styles.open)}>
        <div {...stylex.props(styles.half)}>
          <span {...stylex.props(ui.label)}>Open source</span>
          <h2 {...stylex.props(ui.h2)}>Yours to read, build and change.</h2>
          <p {...stylex.props(ui.lede)}>
            A SwiftUI app over Chromium, with one Swift interface between them. Try the app on the stub engine in
            minutes, no Chromium build needed.
          </p>
          <div {...stylex.props(styles.values)}>
            {VALUES.map((value) => (
              <span key={value} {...stylex.props(styles.value)}>
                {value}
              </span>
            ))}
          </div>
          <Command>git clone {REPO}</Command>
          <Command>scripts/run.sh --stub</Command>
        </div>
        <div {...stylex.props(styles.half, styles.layers)}>
          <Layer name="UI">The app. SwiftUI and AppKit, product state and presentation.</Layer>
          <Layer name="DevKit">Swift engine protocols, a stub engine, the live Chromium adapter.</Layer>
          <Layer name="Core">Native integration, built inside the Chromium tree as {"//ody"}.</Layer>
          <Layer name="Chromium" dark>
            A pinned version, build flags and a short patch series.
          </Layer>
        </div>
      </div>
    </section>
  );
}
