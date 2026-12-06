import * as stylex from "@stylexjs/stylex";
import { Icon } from "@/components/Icon";
import { styles } from "./styles";

/** A tab led by its site's icon in `color`, or a folder or button led by `chevron`. */
type RowProps = {
  title: string;
  color?: string;
  letter?: string;
  chevron?: string;
  on?: boolean;
  sound?: boolean;
  inside?: boolean;
  style?: stylex.StyleXStyles;
};

export function Row({ title, color, letter, chevron, on, sound, inside, style }: RowProps) {
  return (
    <div {...stylex.props(styles.row, on && styles.on, inside && styles.inside, style)}>
      {chevron ? (
        <span {...stylex.props(styles.chevron)}>{chevron}</span>
      ) : (
        color && <Icon color={color}>{letter}</Icon>
      )}
      <span {...stylex.props(!sound && styles.end)}>{title}</span>
      {sound && <span {...stylex.props(styles.end, styles.sound)}>♪</span>}
    </div>
  );
}
