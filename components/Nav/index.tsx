import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
import { DOCS, REPO } from "@/lib/site";
import { styles } from "./styles";

export function Nav({ current }: { current: "home" | "features" }) {
  const home = current === "home";
  return (
    <nav {...stylex.props(styles.nav, home && styles.home)}>
      <Link href="/" {...stylex.props(styles.logo, home && styles.homeLogo)}>
        <Image src="/icon.png" alt="" width={32} height={32} {...stylex.props(home && styles.homeIcon)} />
        Ody
      </Link>
      <Link href="/features/" {...stylex.props(styles.item, current === "features" && styles.itemOn)}>
        Features
      </Link>
      <a {...stylex.props(styles.item)} href={DOCS}>
        {home ? "Docs" : "Docs ↗"}
      </a>
      {home && (
        <a {...stylex.props(styles.item)} href={REPO}>
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </nav>
  );
}
