import Link from "next/link";
import { Footer, Nav } from "@/components/chrome";
import { Hero } from "@/components/Hero";
import { hasClip } from "@/components/Media";
import { Previews } from "@/components/Preview";
import { PREVIEWS } from "@/lib/features";
import { latestRelease } from "@/lib/release";
import { DOWNLOAD, REPO } from "@/lib/site";

export default async function Home() {
  const release = await latestRelease();
  return (
    <main className="home">
      <header className="hero">
        <Nav />
        <Hero download={release?.url ?? DOWNLOAD} />
      </header>

      <section className="inside">
        <h2>Inside Ody</h2>
        <Previews clips={PREVIEWS.map((preview) => preview.id).filter(hasClip)} />
        <Link className="more" href="/features/">
          Explore all features →
        </Link>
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

      <Footer />
    </main>
  );
}
