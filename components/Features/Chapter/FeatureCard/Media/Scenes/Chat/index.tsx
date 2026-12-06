import * as stylex from "@stylexjs/stylex";
import { Lights } from "@/components/Lights";
import { Message } from "./Message";
import { styles } from "./styles";

/** A chat window with a link in it, for Little Ody to open. */
export function Chat({ style }: { style: stylex.StyleXStyles }) {
  return (
    <div {...stylex.props(styles.chat, style)}>
      <div {...stylex.props(styles.top)}>
        <Lights /># planning
      </div>
      <Message from="Ana" tint="#5e6ad2">
        The notes from this morning are up.
      </Message>
      <Message from="João" tint="#e0533d">
        Here they are: <u {...stylex.props(styles.address)}>docs.example.com/q1-planning</u>
      </Message>
      <Message from="Ana" tint="#5e6ad2">
        Thanks, reading now.
      </Message>
    </div>
  );
}
