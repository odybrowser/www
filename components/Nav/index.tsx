import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
import { DOCS, REPO } from "@/lib/site";
import { styles } from "./styles";

export function Nav({ current }: { current: "home" | "features" }) {
  const home = current === "home";
  const links = (
    <>
      <Link
        href="/features/"
        aria-current={home ? undefined : "page"}
        {...stylex.props(styles.item, !home && styles.itemOn)}
      >
        Features
      </Link>
      <a {...stylex.props(styles.item)} href={DOCS}>
        {home ? "Docs" : "Docs ↗"}
      </a>
      <a {...stylex.props(styles.item)} href={REPO}>
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </>
  );
  return (
    <nav {...stylex.props(styles.nav, home ? styles.home : styles.features)}>
      <Link href="/" {...stylex.props(styles.logo, home ? styles.homeLogo : styles.featuresLogo)}>
        <Image
          src="/icon.png"
          alt=""
          width={32}
          height={32}
          {...stylex.props(home ? styles.homeIcon : styles.featuresIcon)}
        />
        Ody
      </Link>
      {home ? (
        <>
          <div {...stylex.props(styles.links)}>{links}</div>
          <button type="button" aria-label="Menu" popoverTarget="home-menu" {...stylex.props(styles.toggle)}>
            <svg width="28" height="22" viewBox="0 0 32 22" stroke="currentColor" strokeWidth="2.25" aria-hidden="true">
              <path d="M0 5H32M0 17H32" />
            </svg>
          </button>
          <div id="home-menu" popover="auto" {...stylex.props(styles.menu)}>
            <div {...stylex.props(styles.menuLinks)}>{links}</div>
          </div>
        </>
      ) : (
        links
      )}
    </nav>
  );
}
