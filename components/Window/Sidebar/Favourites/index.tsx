import * as stylex from "@stylexjs/stylex";
import { Icon } from "@/components/Icon";
import type { Space } from "@/lib/spaces";
import { styles } from "./styles";

export function Favourites({ favs, style }: { favs: Space["favs"]; style?: stylex.StyleXStyles }) {
  return (
    <div {...stylex.props(styles.favs, style)}>
      {favs.map(([letter, color]) => (
        <b key={letter} {...stylex.props(styles.fav)}>
          <Icon color={color} size="tile">
            {letter}
          </Icon>
        </b>
      ))}
    </div>
  );
}
