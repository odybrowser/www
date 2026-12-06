import * as stylex from "@stylexjs/stylex";
import { Nav } from "@/components/Nav";
import { ui } from "@/styles/ui";
import { Copy } from "./Copy";
import { Scene } from "./Scene";
import { styles } from "./styles";

export function Hero({ download }: { download: string }) {
  return (
    <header {...stylex.props(styles.hero)}>
      <Nav style={[ui.column, styles.nav]} />
      <div {...stylex.props(ui.column, styles.columns)}>
        <Copy download={download} />
        <Scene />
      </div>
    </header>
  );
}
