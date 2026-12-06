import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { DOCS, DOWNLOAD, RELEASES, REPO } from "@/lib/site";
import { color, font, space } from "@/styles/tokens.stylex";

const styles = stylex.create({
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(18px, 2.3vw, 33px)",
    padding: "20px clamp(16px, 3.3vw, 40px)",
    font: `560 16px / 1 ${font.sans}`,
  },
  logo: {
    font: `400 36px / 1 ${font.serif}`,
    marginRight: "auto",
    display: "flex",
    alignItems: "center",
    gap: 9,
  },
  mark: {
    width: 23,
    height: 23,
    borderRadius: "30%",
    backgroundImage: "linear-gradient(145deg, #b0a0f0, #e9b8d5 55%, #ffd3a3)",
  },
  item: {
    padding: "6px 0",
    boxShadow: { default: null, ":hover": `inset 0 -1.5px 0 ${color.ink}` },
  },
  itemOn: {
    boxShadow: `inset 0 -1.5px 0 ${color.ink}`,
  },

  footer: {
    display: "grid",
    gridTemplateColumns: { default: "1.4fr 1fr 1fr 1fr", "@media (max-width: 700px)": "1fr 1fr" },
    gap: 30,
    padding: `46px ${space.gutter} 0`,
    font: `13px / 1.9 ${font.mono}`,
    color: color.ink2,
  },
  footerLogo: {
    display: "block",
    font: `400 30px / 1 ${font.serif}`,
    color: color.ink,
    marginBottom: 18,
  },
  footerHeading: {
    display: "block",
    color: color.ink,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    fontSize: 11,
    marginBottom: 6,
  },
  footerLink: {
    display: "block",
    color: { default: null, ":hover": color.ink },
  },
});

export function Nav({ current, style }: { current?: "features"; style?: stylex.StyleXStyles }) {
  return (
    <nav {...stylex.props(styles.nav, style)}>
      <Link href="/" {...stylex.props(styles.logo)}>
        <i {...stylex.props(styles.mark)} />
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

export function Footer({ style }: { style?: stylex.StyleXStyles }) {
  const heading = stylex.props(styles.footerHeading);
  const link = stylex.props(styles.footerLink);
  return (
    <footer {...stylex.props(styles.footer, style)}>
      <div>
        <span {...stylex.props(styles.footerLogo)}>Ody</span>
        Not affiliated with
        <br />
        The Browser Company
      </div>
      <div>
        <b {...heading}>Product</b>
        <Link href={DOWNLOAD} {...link}>
          Download
        </Link>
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
        <a href={`${REPO}/issues`} {...link}>
          Issues
        </a>
        <Link href="/#faq" {...link}>
          FAQ
        </Link>
      </div>
    </footer>
  );
}
