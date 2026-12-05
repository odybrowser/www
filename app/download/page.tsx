import type { Metadata } from "next";
import { Footer, Nav } from "@/components/chrome";
import { latestRelease } from "@/lib/release";
import { RELEASES } from "@/lib/site";

export const metadata: Metadata = { title: "Download" };

export default async function Download() {
  const release = await latestRelease();
  return (
    <main className="wrap">
      <Nav current="download" />
      <header className="copy">
        <span className="label">For Apple silicon Macs · macOS 14 or newer</span>
        <h1>
          Get <i>Ody.</i>
        </h1>
        {release ? (
          <>
            <div className="cta">
              <a className="btn" href={release.url}>
                Download Ody {release.version}
              </a>
            </div>
            <p className="meta">
              {release.megabytes} MB disk image · released {release.date} ·{" "}
              <a className="link" href={release.notes}>
                Release notes
              </a>
            </p>
          </>
        ) : (
          <>
            <p>There’s no release yet. Builds will be listed on GitHub.</p>
            <div className="cta">
              <a className="btn" href={RELEASES}>
                See releases
              </a>
            </div>
          </>
        )}
      </header>

      <section className="sec first-open">
        <span className="label">The first time</span>
        <h2 className="h2">Opening Ody</h2>
        <p className="lede">
          Ody isn’t notarized by Apple yet, so macOS stops it the first time. You allow it once and it opens normally
          from then on.
        </p>
        <ol>
          <li>
            <b>Drag Ody to Applications.</b>
            <span>Open the downloaded file and drag Ody onto the Applications folder next to it.</span>
          </li>
          <li>
            <b>Open Ody once.</b>
            <span>macOS says it can’t verify Ody and doesn’t open it. Close that message with Done.</span>
          </li>
          <li>
            <b>Choose Open Anyway.</b>
            <span>
              In System Settings ▸ Privacy & Security, scroll to Security, click Open Anyway next to Ody and confirm.
            </span>
          </li>
        </ol>
      </section>
      <Footer />
    </main>
  );
}
