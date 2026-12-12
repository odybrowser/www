import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
import { DOCS } from "@/lib/site";
import { styles } from "./styles";

export function Nav({ current, style }: { current?: "features"; style?: stylex.StyleXStyles }) {
  return (
    <nav {...stylex.props(styles.nav, style)}>
      <Link href="/" {...stylex.props(styles.logo)}>
        <Image src="/icon.png" alt="" width={32} height={32} />
        Ody
      </Link>
      <Link href="/features/" {...stylex.props(styles.item, current === "features" && styles.itemOn)}>
        Features
      </Link>
      <a {...stylex.props(styles.item)} href={DOCS}>
        Docs ↗
      </a>
    </nav>
  );
}
