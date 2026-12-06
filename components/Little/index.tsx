import * as stylex from "@stylexjs/stylex";
import { Lights } from "@/components/Lights";
import { Notes } from "@/components/Sites";
import { styles } from "./styles";

export function Little({ hidden, style }: { hidden?: boolean; style: stylex.StyleXStyles }) {
  return (
    <div {...stylex.props(styles.little, hidden && styles.hidden, style)}>
      <div {...stylex.props(styles.top)}>
        <Lights small />
        docs.example.com<b {...stylex.props(styles.open)}>Open in Personal ↗</b>
      </div>
      <Notes />
    </div>
  );
}
