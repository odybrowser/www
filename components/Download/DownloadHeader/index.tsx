import * as stylex from "@stylexjs/stylex";
import type { Release } from "@/lib/release";
import { RELEASES } from "@/lib/site";
import { ui } from "@/styles/ui";
import { styles } from "./styles";

/** The latest release's disk image, or a link to the releases list before there is one. */
export function DownloadHeader({ release }: { release: Release | null }) {
  return (
    <header {...stylex.props(styles.head)}>
      <span {...stylex.props(ui.label)}>For Apple silicon Macs · macOS 14 or newer</span>
      <h1 {...stylex.props(styles.title)}>
        Get <i>Ody.</i>
      </h1>
      {release ? (
        <>
          <div {...stylex.props(styles.actions, styles.actionsUnderTitle)}>
            <a {...stylex.props(ui.btn)} href={release.url}>
              Download Ody {release.version}
            </a>
          </div>
          <p {...stylex.props(styles.meta)}>
            {release.megabytes} MB disk image · released {release.date} ·{" "}
            <a {...stylex.props(ui.link, styles.metaLink)} href={release.notes}>
              Release notes
            </a>
          </p>
        </>
      ) : (
        <>
          <p {...stylex.props(styles.text)}>There’s no release yet. Builds will be listed on GitHub.</p>
          <div {...stylex.props(styles.actions)}>
            <a {...stylex.props(ui.btn)} href={RELEASES}>
              See releases
            </a>
          </div>
        </>
      )}
    </header>
  );
}
