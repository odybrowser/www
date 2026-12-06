import * as stylex from "@stylexjs/stylex";
import { CHIP } from "@/lib/features";
import type { Status } from "@/lib/inventory";
import { styles, status as tint } from "./styles";

export function Chip({ status, small }: { status: Status; small?: boolean }) {
  return <span {...stylex.props(styles.chip, small && styles.small, tint[status])}>{CHIP[status]}</span>;
}
