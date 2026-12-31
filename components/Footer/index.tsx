import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { AppearanceControl } from "@/components/Appearance";
import { DOCS, RELEASES, REPO } from "@/lib/site";
import { styles } from "./styles";

export function Footer({ download, style }: { download: string; style?: stylex.StyleXStyles }) {
  const heading = stylex.props(styles.heading);
  const link = stylex.props(styles.link);
  return (
    <footer {...stylex.props(styles.footer, style)}>
      <div>
        <span {...stylex.props(styles.logo)}>Ody</span>
        Not affiliated with
        <br />
        The Browser Company
      </div>
      <div>
        <b {...heading}>Product</b>
        <a href={download} {...link}>
          Download
        </a>
        <Link href="/features/" {...link}>
          Features
        </Link>
        <a href={RELEASES} {...link}>
          Release notes
        </a>
      </div>
      <div>
        <b {...heading}>Source</b>
        <a href={REPO} {...link}>
          GitHub
        </a>
        <a href={DOCS} {...link}>
          Architecture
        </a>
        <a href={`${REPO}/blob/main/LICENSE`} {...link}>
          Licence
        </a>
      </div>
      <div>
        <b {...heading}>Help</b>
        <Link href="/privacy/" {...link}>
          Privacy
        </Link>
        <a href={`${REPO}/issues`} {...link}>
          Issues
        </a>
      </div>
      <div {...stylex.props(styles.appearance)}>
        <AppearanceControl />
      </div>
    </footer>
  );
}
