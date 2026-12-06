import * as stylex from "@stylexjs/stylex";
import { Fit } from "@/components/Fit";
import { Little } from "@/components/Little";
import { Pip } from "@/components/Pip";
import { Win } from "@/components/Window";
import { place } from "@/styles/ui";
import { styles } from "./styles";

export function Scene() {
  return (
    <div
      {...stylex.props(styles.scene)}
      role="img"
      aria-label="Ody with the Personal Space sidebar, a Lisbon bakery open in Peek, a floating concert player, and planning notes in Little Ody"
    >
      <Fit w={1048} h={592} open>
        <div {...stylex.props(place.at(0, 4, 820, 580))}>
          <Win si={0} peek="shown" style={styles.window} />
        </div>
        <Little style={place.at(715, 248, 330, 270)} />
        <Pip style={place.at(13, 443, 260, 147)} />
        <span {...stylex.props(styles.tag(376, 12))}>Peek</span>
        <span {...stylex.props(styles.tag(13, 404))}>Picture-in-picture</span>
      </Fit>
    </div>
  );
}
