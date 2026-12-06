import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/chrome";
import { Hero } from "@/components/Hero";
import { hasClip } from "@/components/Media";
import { Previews } from "@/components/Preview";
import { PREVIEWS } from "@/lib/features";
import { latestRelease } from "@/lib/release";
import { DOWNLOAD, REPO } from "@/lib/site";
import { color, font, home, space } from "@/styles/tokens.stylex";
import { ui } from "@/styles/ui";

const u = home.u;
const STACKED = "@media (max-width: 900px)";

const ink = stylex.createTheme(color, { ink: "#261e32" });
const gutter = stylex.createTheme(space, { gutter: home.edge });

const styles = stylex.create({
  home: {
    color: color.ink,
    paddingBottom: 64,
  },
  heading: {
    font: `400 max(38px, calc(3.9 * ${u})) / 1 ${font.serif}`,
    letterSpacing: "-0.04em",
    margin: 0,
    padding: `max(40px, calc(2.6 * ${u})) ${home.edge} calc(1 * ${u})`,
  },
  more: {
    display: "block",
    width: "max-content",
    margin: `max(28px, calc(2.8 * ${u})) auto 0`,
    font: `630 max(16px, calc(1.35 * ${u})) / 1.3 ${font.sans}`,
    textDecoration: { default: null, ":hover": "underline" },
    textUnderlineOffset: 4,
  },

  open: {
    display: "grid",
    gridTemplateColumns: { default: "1fr 1fr", [STACKED]: "1fr" },
    gap: { default: 56, [STACKED]: 32 },
    alignItems: "start",
  },
  half: {
    minWidth: 0,
  },
  values: {
    display: "flex",
    gap: 8,
    flexWrap: "wrap",
    margin: "22px 0 26px",
  },
  value: {
    font: `14px ${font.sans}`,
    padding: "8px 13px",
    borderRadius: 999,
    boxShadow: `inset 0 0 0 1px ${color.rule}`,
    backgroundColor: "#fff",
    "::before": {
      content: '"✓ "',
      color: color.ok,
    },
  },
  command: {
    display: "block",
    font: `14px / 1.3 ${font.mono}`,
    backgroundColor: color.paper2,
    padding: "12px 14px",
    borderRadius: 8,
    marginTop: 8,
    overflowX: "auto",
    whiteSpace: "nowrap",
  },
  prompt: {
    textDecoration: "none",
    opacity: 0.45,
  },
  layers: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  layer: {
    display: "grid",
    gridTemplateColumns: "110px 1fr",
    gap: 16,
    alignItems: "center",
    padding: "16px 18px",
    borderRadius: 12,
    backgroundColor: "#fff",
    boxShadow: `0 0 0 1px ${color.rule}`,
  },
  layerDark: {
    backgroundColor: color.ink,
    boxShadow: "none",
  },
  layerName: {
    font: `400 24px ${font.serif}`,
  },
  layerNameDark: {
    color: "#fff",
  },
  layerText: {
    font: `14px / 1.4 ${font.sans}`,
    color: color.ink2,
  },
  layerTextDark: {
    color: "rgba(255, 255, 255, 0.7)",
  },

  center: {
    textAlign: "center",
  },
  faq: {
    maxWidth: 820,
    margin: "34px auto 0",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.ink,
  },
  item: {
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.rule,
    padding: "18px 0",
  },
  question: {
    listStyle: "none",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    font: `400 22px / 1.3 ${font.serif}`,
    "::-webkit-details-marker": {
      display: "none",
    },
    "::after": {
      content: { default: '"+"', [stylex.when.ancestor("[open]")]: '"–"' },
      font: `300 24px ${font.sans}`,
      color: color.ink2,
    },
  },
  answer: {
    font: `16px / 1.6 ${font.sans}`,
    color: color.ink2,
    margin: "10px 0 0",
    maxWidth: 680,
  },
});

const Command = ({ children }: { children: ReactNode }) => (
  <code {...stylex.props(styles.command)}>
    <s {...stylex.props(styles.prompt)}>$</s> {children}
  </code>
);

const Layer = ({ name, dark, children }: { name: string; dark?: boolean; children: ReactNode }) => (
  <div {...stylex.props(styles.layer, dark && styles.layerDark)}>
    <b {...stylex.props(styles.layerName, dark && styles.layerNameDark)}>{name}</b>
    <span {...stylex.props(styles.layerText, dark && styles.layerTextDark)}>{children}</span>
  </div>
);

const Question = ({ ask, open, children }: { ask: string; open?: boolean; children: ReactNode }) => (
  <details {...stylex.props(styles.item, stylex.defaultMarker())} open={open}>
    <summary {...stylex.props(styles.question)}>{ask}</summary>
    <p {...stylex.props(styles.answer)}>{children}</p>
  </details>
);

export default async function Home() {
  const release = await latestRelease();
  return (
    <main {...stylex.props(ink, gutter, styles.home)}>
      <Hero download={release?.url ?? DOWNLOAD} />

      <section {...stylex.props(ui.column)}>
        <h2 {...stylex.props(styles.heading)}>Inside Ody</h2>
        <Previews clips={PREVIEWS.map((preview) => preview.id).filter(hasClip)} />
        <Link {...stylex.props(styles.more)} href="/features/">
          Explore all features →
        </Link>
      </section>

      <section {...stylex.props(ui.sec, ui.column)}>
        <div {...stylex.props(styles.open)}>
          <div {...stylex.props(styles.half)}>
            <span {...stylex.props(ui.label)}>Open source</span>
            <h2 {...stylex.props(ui.h2)}>Yours to read, build and change.</h2>
            <p {...stylex.props(ui.lede)}>
              A SwiftUI app over Chromium, with one Swift interface between them. Try the app on the stub engine in
              minutes, no Chromium build needed.
            </p>
            <div {...stylex.props(styles.values)}>
              {["Free and open source", "No account", "Native SwiftUI and AppKit", "Chrome extensions"].map((value) => (
                <span key={value} {...stylex.props(styles.value)}>
                  {value}
                </span>
              ))}
            </div>
            <Command>git clone {REPO}</Command>
            <Command>scripts/run.sh --stub</Command>
          </div>
          <div {...stylex.props(styles.half, styles.layers)}>
            <Layer name="UI">The app. SwiftUI and AppKit, product state and presentation.</Layer>
            <Layer name="DevKit">Swift engine protocols, a stub engine, the live Chromium adapter.</Layer>
            <Layer name="Core">Native integration, built inside the Chromium tree as {"//ody"}.</Layer>
            <Layer name="Chromium" dark>
              A pinned version, build flags and a short patch series.
            </Layer>
          </div>
        </div>
      </section>

      <section {...stylex.props(ui.sec, ui.column)} id="faq">
        <div {...stylex.props(styles.center)}>
          <span {...stylex.props(ui.label)}>Questions</span>
          <h2 {...stylex.props(ui.h2)}>Before you switch.</h2>
        </div>
        <div {...stylex.props(styles.faq)}>
          <Question ask="Can I bring my Arc Spaces and tabs over?" open>
            Not yet. Importing from Arc or any other browser isn’t built, so you’ll set Spaces up by hand for now.
          </Question>
          <Question ask="Is Ody made by The Browser Company?">
            No. Ody is an independent, open-source project and isn’t affiliated with The Browser Company.
          </Question>
          <Question ask="Does it have Arc Max or Sync?">
            No. None of Arc Max’s features are built, and there are no accounts: everything stays on your Mac.
          </Question>
        </div>
      </section>

      <Footer style={ui.column} />
    </main>
  );
}
