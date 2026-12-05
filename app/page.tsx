import Link from "next/link";
import { Banner } from "@/components/Banner";
import { Footer, Nav } from "@/components/chrome";
import { Days } from "@/components/Days";
import { Media } from "@/components/Media";
import { BASICS } from "@/lib/features";
import { DOWNLOAD, daysLeft, REPO } from "@/lib/site";

export default function Home() {
  const days = daysLeft();
  return (
    <main className="wrap">
      <Nav current="home" />
      <header className="copy">
        <span className="label">Open source · for Mac · on Chromium</span>
        <h1>
          Arc, <i>rebuilt.</i>
        </h1>
        <p>
          Arc’s desktop app {days ? "shuts" : "shut"} down on December 22. Ody rebuilds its sidebar, Spaces, Peek and
          Little windows as an open-source Mac browser.
        </p>
        <div className="cta">
          <Link className="btn" href={DOWNLOAD}>
            Download for Mac
          </Link>
          <a className="btn light" href={REPO}>
            View on GitHub
          </a>
        </div>
      </header>

      <Banner />

      <div className="count">
        {days > 0 && (
          <b>
            <Days built={days} />
            <small>days</small>
          </b>
        )}
        <p>
          {days > 0
            ? "until Arc’s desktop app is scheduled to shut down. "
            : "Arc’s desktop app shut down on December 22, 2026. "}
          Ody isn’t made by The Browser Company. It’s an independent project that keeps the way Arc worked.
        </p>
      </div>

      <section className="sec">
        <div className="basics-head">
          <div>
            <span className="label">The basics</span>
            <h2 className="h2">
              Everything where
              <br />
              you left it.
            </h2>
          </div>
          <Link className="link" href="/features/">
            See every feature →
          </Link>
        </div>
        <div className="mini">
          {BASICS.map(([id, title, text]) => (
            <Link key={id} href={`/features/#${id}`}>
              <div className="v">
                <Media id={id} />
              </div>
              <b>{title}</b>
              <span>{text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="open">
          <div>
            <span className="label">Open source</span>
            <h2 className="h2">Yours to read, build and change.</h2>
            <p className="lede">
              A SwiftUI app over Chromium, with one Swift interface between them. Try the app on the stub engine in
              minutes, no Chromium build needed.
            </p>
            <div className="values">
              <span>Free and open source</span>
              <span>No account</span>
              <span>Native SwiftUI and AppKit</span>
              <span>Chrome extensions</span>
            </div>
            <code className="cmd">
              <s>$</s> git clone {REPO}
            </code>
            <code className="cmd">
              <s>$</s> scripts/run.sh --stub
            </code>
          </div>
          <div className="layers">
            <div className="layer">
              <b>UI</b>
              <span>The app. SwiftUI and AppKit, product state and presentation.</span>
            </div>
            <div className="layer">
              <b>DevKit</b>
              <span>Swift engine protocols, a stub engine, the live Chromium adapter.</span>
            </div>
            <div className="layer">
              <b>Core</b>
              <span>Native integration, built inside the Chromium tree as {"//ody"}.</span>
            </div>
            <div className="layer dark">
              <b>Chromium</b>
              <span>A pinned version, build flags and a short patch series.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="center">
          <span className="label">Questions</span>
          <h2 className="h2">Before you switch.</h2>
        </div>
        <div className="faq">
          <details open>
            <summary>Can I bring my Arc Spaces and tabs over?</summary>
            <p>
              Not yet. Importing from Arc or any other browser isn’t built, so you’ll set Spaces up by hand for now.
            </p>
          </details>
          <details>
            <summary>Is Ody made by The Browser Company?</summary>
            <p>No. Ody is an independent, open-source project and isn’t affiliated with The Browser Company.</p>
          </details>
          <details>
            <summary>Does it have Arc Max or Sync?</summary>
            <p>No. None of Arc Max’s features are built, and there are no accounts: everything stays on your Mac.</p>
          </details>
        </div>
      </section>

      <div className="final">
        <h2>Bring your sidebar.</h2>
        <p>Free and open source, for Apple silicon Macs.</p>
        <Link className="btn" href={DOWNLOAD}>
          Download for Mac
        </Link>
      </div>
      <Footer />
    </main>
  );
}
