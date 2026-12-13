import * as stylex from "@stylexjs/stylex";
import { Nav } from "@/components/Nav";
import { Copy } from "./Copy";
import { Scene } from "./Scene";
import { styles } from "./styles";

export function Hero({ download }: { download: string }) {
  return (
    <header {...stylex.props(styles.hero)}>
      <Scene />
      <Nav current="home" />
      <Copy download={download} />
    </header>
  );
}
