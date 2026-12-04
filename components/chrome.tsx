import Link from "next/link";
import { DOCS, DOWNLOAD, REPO } from "@/lib/site";

export function Nav({ current }: { current: "home" | "features" }) {
  return (
    <nav className="nav">
      <Link href="/" className="logo">
        <i />
        ody
      </Link>
      <Link href="/" className={current === "home" ? "item on" : "item"}>
        Home
      </Link>
      <Link href="/features/" className={current === "features" ? "item on" : "item"}>
        Features
      </Link>
      <a className="item ext" href={DOCS}>
        Docs
      </a>
      <a className="item ext" href={REPO}>
        GitHub
      </a>
      <a className="btn" href={DOWNLOAD}>
        Download
      </a>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="sitefoot">
      <div>
        <span className="logo">ody</span>
        Not affiliated with
        <br />
        The Browser Company
      </div>
      <div>
        <b>Product</b>
        <a href={DOWNLOAD}>Download</a>
        <Link href="/features/">Features</Link>
        <a href={`${REPO}/releases`}>Release notes</a>
      </div>
      <div>
        <b>Source</b>
        <a href={REPO}>GitHub</a>
        <a href={DOCS}>Architecture</a>
        <a href={`${REPO}/blob/main/LICENSE`}>Licence</a>
      </div>
      <div>
        <b>Help</b>
        <a href={`${REPO}/issues`}>Issues</a>
        <Link href="/#faq">FAQ</Link>
      </div>
    </footer>
  );
}
