import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
import { styles } from "./styles";

export function Logo() {
  return (
    <span {...stylex.props(styles.logo)}>
      <Image src="/icon.png" alt="" width={32} height={32} {...stylex.props(styles.icon)} />
      Ody
    </span>
  );
}

export function LogoLink() {
  return (
    <Link href="/" {...stylex.props(styles.link)}>
      <Logo />
    </Link>
  );
}
