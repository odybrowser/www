import * as stylex from "@stylexjs/stylex";
import { Nav } from "@/components/Nav";
import { Copy } from "./Copy";
import { Scene } from "./Scene";
import { styles } from "./styles";

export function Hero({ download }: { download: string }) {
  return (
    <header {...stylex.props(styles.hero)}>
      <Nav current="home" />
      <div {...stylex.props(styles.content)}>
        <Scene />
        <Copy download={download} />
      </div>
    </header>
  );
}
