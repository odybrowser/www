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
          Ody 1.2.0 and earlier send no usage reports. This page explains how reporting works in releases that enable
          it.
        </p>

        <h2 {...heading}>Your choice</h2>
        <p>
          In <strong>Settings → General → Usage Data → Share usage data</strong>, choose <strong>Minimal</strong> or{" "}
          <strong>Off</strong>. When a release enables reporting, Minimal starts automatically on first launch,
          including after an update, unless you already chose Off. Reports can leave your Mac before you open Settings.
        </p>
        <p>
          Off stops reporting immediately and removes the random installation ID and queued reports from your Mac. A
          report already in transit may still arrive. If Ody shows a save error, use <strong>Try Again</strong> before
          quitting. A saved Off choice survives updates. Turning Minimal back on creates a new ID.
        </p>
        <p>
          To request deletion of earlier reports,{" "}
          <a {...link} href="#deletion">
            copy your ID first
          </a>
          . You can also disable reporting for a launch by setting <code>DO_NOT_TRACK=1</code> in Ody’s environment.
          This clears the ID and queue without changing the saved setting.
        </p>

        <h2 {...heading}>What Minimal sends</h2>
        <p>
          We use these reports to estimate how many installations stay active, which features people use and how quickly
          updates reach them. An installation can represent one of several copies used by the same person.
        </p>
        <ul {...stylex.props(styles.list)}>
          <li>
            The app version and build, updates, and whether the installation appears new, existing or unknown. Ody can
            include the previous build. It does not reconstruct past activity.
          </li>
          <li>
            Days with activity in a regular window, the approximate number of Spaces at the first activity of the day,
            how a Space was created and whether you used two different Spaces in a week.
          </li>
          <li>
            Which features you used that day, such as Peek or Split View. Each report includes a UTC date, a random
            event ID to avoid counting retries twice and the installation ID.
          </li>
        </ul>
        <p>
          Reports exclude web addresses, page titles and content, searches, typed text, and Space and profile names.
          Activity in Incognito, Little Ody and standalone windows is excluded. See the{" "}
          <a {...link} href={`${DOCS}features/usage-data/`}>
            complete list of events and fields
          </a>
          .
        </p>

        <h2 {...heading}>Where reports go</h2>
        <p>
          Ody queues up to 100 events on this Mac. Before sending reports to metrics.odybrowser.com, Ody drops events
          older than seven days. Cloudflare receives your IP address and uses it to limit requests. Cloudflare’s{" "}
          <a {...link} href="https://developers.cloudflare.com/waf/analytics/security-analytics/">
            security analytics
          </a>{" "}
          can include IP addresses in sampled requests and show up to 31 days of history on our plan. This is separate
          from our{" "}
          <a {...link} href="https://github.com/odybrowser/metrics">
            Worker
          </a>
          , which has request logging disabled in its configuration.
        </p>
        <p>
          The Worker replaces the installation ID with a keyed hash before sending events to PostHog in the US. It
          leaves out your IP address and request headers. The hash lets us link reports from the same installation, so
          the data is pseudonymous. Our PostHog project uses a 12-month event retention period. Cleanup runs separately
          and can take longer.
        </p>

        <h2 id="deletion" {...heading}>
          Request deletion
        </h2>
        <p>
          Off does not erase reports already received. Before choosing Off, open Finder, press <strong>⇧⌘G</strong> and
          enter <code>~/Library/Application Support/Ody/Analytics/</code>. If Ody uses the older Oa folder or a custom
          data folder, look in its Analytics folder instead.
        </p>
        <p>
          Open <code>state.json</code> in a text editor and copy only the <code>installation</code> value. Choose Off to
          stop new reports. Email that ID to{" "}
          <a {...link} href="mailto:admin@odybrowser.com">
            admin@odybrowser.com
          </a>{" "}
          and ask us to delete the reports. Never send the whole file or post the ID publicly. We’ll respond within 30
          days. Deletion can take longer.
        </p>
        <p>
          We use the ID to find the matching hash. Without it, we can’t identify your reports from your email address.
        </p>
      </main>
      <Footer download={download} />
    </div>
  );
}
