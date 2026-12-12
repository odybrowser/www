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
      <div {...stylex.props(styles.info)}>
        <span {...stylex.props(styles.location)}>
          <svg
            width="1.26em"
            height="1.26em"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            aria-hidden="true"
          >
            <path d="M12 22s8-8.3 8-13A8 8 0 1 0 4 9c0 4.7 8 13 8 13Z" />
            <circle cx="12" cy="9" r="2.8" />
          </svg>
          Milos, Greece
        </span>
        <a {...stylex.props(styles.explore)} href="#spaces">
          Explore Ody
          <svg
            {...stylex.props(styles.arrow)}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v18M4 13l8 8 8-8" />
          </svg>
        </a>
      </div>
    </header>
  );
}
