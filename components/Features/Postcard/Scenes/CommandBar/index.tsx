import * as stylex from "@stylexjs/stylex";
import { Dim } from "@/components/Dim";
import { Option } from "./Option";
import { styles } from "./styles";

/** The command bar over a dimmed window, part way through typing. */
export function CommandBar() {
  return (
    <>
      <Dim />
      <div {...stylex.props(styles.bar)}>
        <div {...stylex.props(styles.typed)}>
          lis
          <i {...stylex.props(styles.caret)} />
        </div>
        <Option icon="#ff7a59" kind="Switch to Tab" on>
          A long weekend in Lisbon
        </Option>
        <Option icon="#9a98a6" glyph="⌕" kind="Search">
          lisbon weather
        </Option>
        <Option icon="#f0a400" kind="History">
          Tram 28 timetable
        </Option>
      </div>
    </>
  );
}
