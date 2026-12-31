import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/Footer";
import { LogoLink } from "@/components/Logo";
import { DOCS } from "@/lib/site";
import { ui } from "@/styles/ui";
import { styles } from "./styles";

export function Privacy({ download }: { download: string }) {
  const heading = stylex.props(styles.heading);
  const link = stylex.props(styles.link);
  return (
    <div {...stylex.props(ui.wrap)}>
      <main {...stylex.props(styles.article)}>
        <LogoLink />
        <h1 {...stylex.props(styles.title)}>Privacy and usage data</h1>
        <p {...stylex.props(ui.lede)}>
          Starting with Ody 1.3.0, Minimal usage reporting is on by default. Reports never include the sites you visit,
          what you search for or what you type.
        </p>
        <p>
          You can{" "}
          <a {...link} href="#choices">
            turn reporting off
          </a>{" "}
          at any time. To{" "}
          <a {...link} href="#deletion">
            request deletion
          </a>{" "}
          of earlier reports, save your installation ID first.
        </p>

        <h2 {...heading}>What we collect</h2>
        <ul {...stylex.props(styles.list)}>
          <li>
            <strong>Installation and updates.</strong> Ody reports its version and build, the previous build when known,
            and whether the installation appears new, existing or unknown. It never reconstructs past activity.
          </li>
          <li>
            <strong>Active days and features.</strong> Ody reports the days you use a regular window and which features
            you use on those days. Using Peek ten times in a day counts once.
          </li>
          <li>
            <strong>Spaces.</strong> Ody reports roughly how many Spaces you have when you first use the browser each
            day, how you create a Space and whether you use at least two Spaces in a week.
          </li>
        </ul>
        <p>
          Reports exclude web addresses, page titles and content, searches, typed text, and Space and profile names.
          Activity inside Incognito, Little Ody and standalone windows is excluded. See the{" "}
          <a {...link} href={`${DOCS}features/usage-data/#what-is-sent`}>
            full list of events and fields
          </a>
          .
        </p>
        <p>
          Our service sees your IP address to limit abuse. We don’t store your IP address or location with usage
          reports.
        </p>

        <h2 {...heading}>How we use the data</h2>
        <p>
          We use reports to estimate how many installations stay active, which features people use and how quickly
          updates reach them. If you use Ody on two Macs, we count two installations.
        </p>
        <p>
          Ody creates a random ID for each installation. Each event includes the date in UTC and a unique event ID so we
          can avoid counting the same event twice if Ody sends it again.
        </p>

        <h2 {...heading}>Service providers</h2>
        <p>
          <strong>Cloudflare</strong> receives reports at metrics.odybrowser.com. Our{" "}
          <a {...link} href="https://github.com/odybrowser/metrics">
            service
          </a>{" "}
          replaces the installation ID with a code that lets us recognize reports from the same installation.
          Cloudflare’s separate{" "}
          <a {...link} href={`${DOCS}features/usage-data/#privacy`}>
            security logs
          </a>{" "}
          may include IP addresses.
        </p>
        <p>
          <strong>PostHog</strong> processes usage reports in the US. We send the code and events to PostHog without
          your IP address or request headers.
        </p>

        <h2 id="choices" {...heading}>
          Your choices
        </h2>
        <p>
          Open <strong>Settings → General → Usage Data → Share usage data</strong>.
        </p>
        <ul {...stylex.props(styles.list)}>
          <li>
            <strong>Minimal (default)</strong> starts on first launch, including after an update, unless you already
            chose Off. Ody can send a report before you open Settings.
          </li>
          <li>
            <strong>Off</strong> stops reporting and deletes the installation ID and unsent reports from your Mac. A
            report already on its way may still arrive. Your choice carries over to future updates. If Ody shows a save
            error, choose <strong>Try Again</strong> before quitting. Turning Minimal back on creates a new ID.
          </li>
        </ul>
        <p>
          You can also launch Ody with <code>DO_NOT_TRACK=1</code>. This stops reporting for that launch and clears the
          ID and unsent reports without changing your saved choice.
        </p>

        <h2 id="deletion" {...heading}>
          Retention and deletion
        </h2>
        <p>
          Ody keeps up to 100 unsent events on your Mac and drops events older than seven days before sending. PostHog
          keeps events for 12 months. Cleanup can take longer.
        </p>
        <p>
          Turning reporting off leaves earlier reports in PostHog. To request deletion,{" "}
          <strong>save your installation ID before turning reporting off</strong>. We use it to find your reports. Your
          email address alone can’t identify them.
        </p>
        <ol {...stylex.props(styles.list)}>
          <li>
            In Finder, press <strong>⇧⌘G</strong> and enter <code>~/Library/Application Support/Ody/Analytics/</code>.
            If Ody uses the older Oa folder or a custom data folder, open its Analytics folder instead.
          </li>
          <li>
            Open <code>state.json</code> in a text editor and copy only the <code>installation</code> value. Never send
            the whole file or post the ID publicly.
          </li>
          <li>
            Choose Off to stop new reports. Email the saved ID to{" "}
            <a {...link} href="mailto:privacy@odybrowser.com">
              privacy@odybrowser.com
            </a>{" "}
            and ask us to delete the reports for that installation.
          </li>
        </ol>
        <p>We’ll respond within 30 days. Deletion can take longer.</p>
      </main>
      <Footer download={download} />
    </div>
  );
}
