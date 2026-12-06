import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";
import { Footer, Nav } from "@/components/chrome";
import { latestRelease } from "@/lib/release";
import { RELEASES } from "@/lib/site";
import { color, font, space } from "@/styles/tokens.stylex";
import { ui } from "@/styles/ui";

const styles = stylex.create({
  head: {
    textAlign: "center",
    padding: `34px ${space.gutter} 40px`,
  },
  title: {
    font: `400 clamp(56px, 8.3vw, 100px) / 0.95 ${font.serif}`,
    letterSpacing: "-0.045em",
    margin: "16px 0 0",
  },
  text: {
    font: `clamp(17px, 1.7vw, 20px) / 1.5 ${font.sans}`,
    color: color.ink2,
    margin: "20px auto 26px",
    maxWidth: 620,
  },
  actions: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 12,
  },
  actionsUnderTitle: {
    marginTop: 40,
  },
  meta: {
    font: `14px / 1.5 ${font.sans}`,
    color: color.ink2,
    margin: "18px auto 0",
    maxWidth: 620,
  },
  metaLink: {
    fontSize: 14,
    color: color.ink,
  },

  firstOpen: {
    maxWidth: 900,
    margin: "0 auto",
    paddingTop: "clamp(32px, 5vw, 56px)",
  },
  steps: {
    listStyle: "none",
    counterReset: "step",
    display: "grid",
    gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 760px)": "1fr" },
    gap: 16,
    padding: 0,
    margin: "34px 0 0",
  },
  step: {
    counterIncrement: "step",
    padding: "22px 20px",
    borderRadius: 14,
    backgroundColor: "#fff",
    boxShadow: `0 0 0 1px ${color.rule}`,
    "::before": {
      content: "counter(step)",
      display: "block",
      font: `italic 400 40px / 1 ${font.serif}`,
      color: color.ink2,
      marginBottom: 14,
    },
  },
  stepTitle: {
    display: "block",
    font: `400 21px / 1.2 ${font.serif}`,
    letterSpacing: "-0.01em",
    marginBottom: 6,
  },
  stepText: {
    font: `15px / 1.5 ${font.sans}`,
    color: color.ink2,
  },
});

const STEPS = [
  ["Drag Ody to Applications.", "Open the downloaded file and drag Ody onto the Applications folder next to it."],
  ["Open Ody once.", "macOS says it can’t verify Ody and doesn’t open it. Close that message with Done."],
  [
    "Choose Open Anyway.",
    "In System Settings ▸ Privacy & Security, scroll to Security, click Open Anyway next to Ody and confirm.",
  ],
];

export const metadata: Metadata = { title: "Download" };

export default async function Download() {
  const release = await latestRelease();
  return (
    <main {...stylex.props(ui.wrap)}>
      <Nav />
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

      <section {...stylex.props(ui.sec, styles.firstOpen)}>
        <span {...stylex.props(ui.label)}>The first time</span>
        <h2 {...stylex.props(ui.h2)}>Opening Ody</h2>
        <p {...stylex.props(ui.lede)}>
          Ody isn’t notarized by Apple yet, so macOS stops it the first time. You allow it once and it opens normally
          from then on.
        </p>
        <ol {...stylex.props(styles.steps)}>
          {STEPS.map(([title, text]) => (
            <li key={title} {...stylex.props(styles.step)}>
              <b {...stylex.props(styles.stepTitle)}>{title}</b>
              <span {...stylex.props(styles.stepText)}>{text}</span>
            </li>
          ))}
        </ol>
      </section>
      <Footer />
    </main>
  );
}
