import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";
import { Footer, Nav } from "@/components/chrome";
import { Media } from "@/components/Media";
import { CHAPTERS, CHIP } from "@/lib/features";
import { inventory, type Row, type Status, tally } from "@/lib/inventory";
import { INVENTORY } from "@/lib/site";
import { color, font, space } from "@/styles/tokens.stylex";
import { ui } from "@/styles/ui";

const NARROW = "@media (max-width: 800px)";
const WIDE = "@media (min-width: 801px)";

const styles = stylex.create({
  head: {
    padding: `50px ${space.gutter} 30px`,
    display: "grid",
    gridTemplateColumns: { default: "1fr auto", "@media (max-width: 900px)": "1fr" },
    gap: "24px 40px",
    alignItems: "end",
  },
  title: {
    font: `400 clamp(46px, 6.7vw, 80px) / 0.98 ${font.serif}`,
    letterSpacing: "-0.04em",
    margin: "14px 0",
  },
  counts: {
    display: "flex",
    gap: 28,
  },
  count: {
    display: "block",
    font: `400 48px / 1 ${font.serif}`,
    letterSpacing: "-0.03em",
  },
  countLabel: {
    font: `13px ${font.sans}`,
    color: color.ink2,
  },

  jump: {
    position: "sticky",
    top: 0,
    zIndex: 3,
    display: "flex",
    gap: 6,
    padding: `14px ${space.gutter}`,
    backgroundColor: "rgba(250, 249, 246, 0.9)",
    backdropFilter: "blur(10px)",
    borderBlockWidth: 1,
    borderBlockStyle: "solid",
    borderBlockColor: color.rule,
    overflowX: "auto",
    scrollbarWidth: "none",
  },
  jumpLink: {
    font: `500 14px / 1 ${font.sans}`,
    padding: "9px 14px",
    borderRadius: 999,
    backgroundColor: { default: color.paper2, ":hover": color.ink },
    color: { default: null, ":hover": "#fff" },
    whiteSpace: "nowrap",
  },

  chapter: {
    padding: `clamp(48px, 6vw, 70px) ${space.gutter} 0`,
    // Leaves room for the sticky bar when a link jumps here.
    scrollMarginTop: 40,
  },
  chapterLabel: {
    display: "block",
  },
  chapterTitle: {
    font: `400 clamp(32px, 3.9vw, 46px) / 1.05 ${font.serif}`,
    letterSpacing: "-0.025em",
    margin: "12px 0 28px",
  },
  chapterLede: {
    margin: "-14px 0 20px",
    fontSize: 16,
  },
  inlineLink: {
    textDecoration: "underline",
    textUnderlineOffset: 3,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: { default: "1fr 1fr", [NARROW]: "1fr" },
    borderWidth: "1px 0 0 1px",
    borderStyle: "solid",
    borderColor: color.rule,
  },
  card: {
    borderWidth: "0 1px 1px 0",
    borderStyle: "solid",
    borderColor: color.rule,
    padding: { default: "26px 28px 28px", [NARROW]: "22px 18px 24px" },
    display: "flex",
    flexDirection: "column",
    backgroundColor: "rgba(255, 255, 255, 0.35)",
    scrollMarginTop: 70,
    minWidth: 0,
  },
  cardWide: {
    gridColumn: { default: null, [WIDE]: "span 2" },
    display: { default: "flex", [WIDE]: "grid" },
    gridTemplateColumns: { default: null, [WIDE]: "340px 1fr" },
    gap: { default: null, [WIDE]: 36 },
    alignItems: { default: null, [WIDE]: "center" },
  },
  cardHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  cardTitle: {
    font: `400 28px / 1.12 ${font.serif}`,
    letterSpacing: "-0.015em",
    margin: "0 0 8px",
  },
  cardTitleWide: {
    fontSize: { default: null, [WIDE]: 40 },
    letterSpacing: { default: "-0.015em", [WIDE]: "-0.025em" },
  },
  cardText: {
    font: `15px / 1.55 ${font.sans}`,
    color: color.ink2,
    margin: "0 0 20px",
    maxWidth: 460,
  },
  cardTextWide: {
    fontSize: { default: null, [WIDE]: 17 },
  },
  cardNote: {
    font: `12px / 1.5 ${font.mono}`,
    color: "#855a14",
    margin: "-10px 0 18px",
  },
  visual: {
    marginTop: "auto",
    aspectRatio: "16 / 10",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#fff",
    boxShadow: "0 24px 40px -30px rgba(40, 30, 20, 0.45), 0 0 0 1px rgba(0, 0, 0, 0.06)",
  },
  visualWide: {
    marginTop: { default: "auto", [WIDE]: 0 },
  },

  rest: {
    display: "grid",
    gridTemplateColumns: { default: "1fr 1fr", [NARROW]: "1fr" },
    gap: "0 40px",
    marginTop: 8,
  },
  section: {
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.rule,
    padding: "14px 0",
  },
  sectionHead: {
    listStyle: "none",
    cursor: "pointer",
    display: "grid",
    gridTemplateColumns: { default: "1fr 120px 60px", [NARROW]: "1fr 70px 50px" },
    gap: 14,
    alignItems: "center",
    font: `400 20px / 1.2 ${font.serif}`,
    "::-webkit-details-marker": {
      display: "none",
    },
  },
  bar: {
    height: 6,
    gap: 1,
    display: "flex",
  },
  barPart: (flex: number) => ({
    flex,
    borderRadius: 1,
  }),
  sectionTally: {
    font: `12px ${font.mono}`,
    color: color.ink2,
    textAlign: "right",
  },
  rows: {
    listStyle: "none",
    margin: "10px 0 0",
    padding: 0,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    padding: "7px 0",
    font: `14px / 1.35 ${font.sans}`,
    borderTopWidth: 1,
    borderTopStyle: "dashed",
    borderTopColor: color.rule,
  },
  rowNote: {
    display: "block",
    font: `12px / 1.45 ${font.sans}`,
    color: color.ink2,
    marginTop: 2,
  },

  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    font: `500 12px / 1 ${font.sans}`,
    padding: "6px 9px",
    borderRadius: 999,
    whiteSpace: "nowrap",
  },
  chipSmall: {
    fontSize: 11,
    padding: "4px 7px",
  },
});

const chip = stylex.create({
  ok: {
    backgroundColor: "#e3f1e8",
    color: "#1f6040",
  },
  part: {
    backgroundColor: "#f8ecd6",
    color: "#855a14",
  },
  none: {
    backgroundColor: color.paper2,
    color: color.ink2,
  },
});

const fill = stylex.create({
  ok: {
    backgroundColor: color.ok,
  },
  part: {
    backgroundColor: color.part,
  },
  none: {
    backgroundColor: color.none,
  },
});

const Count = ({ label, children }: { label: string; children: number }) => (
  <div>
    <b {...stylex.props(styles.count)}>{children}</b>
    <span {...stylex.props(styles.countLabel)}>{label}</span>
  </div>
);

const Chip = ({ status, small }: { status: Status; small?: boolean }) => (
  <span {...stylex.props(styles.chip, small && styles.chipSmall, chip[status])}>{CHIP[status]}</span>
);

export const metadata: Metadata = {
  title: "Features",
  description: "Which of Arc’s features work in Ody today, which work in part, and which aren’t built yet.",
};

function Section({ name, rows }: { name: string; rows: Row[] }) {
  const n = tally(rows);
  return (
    <details {...stylex.props(styles.section)}>
      <summary {...stylex.props(styles.sectionHead)}>
        <span>{name.replace(/:.*/, "")}</span>
        <span {...stylex.props(styles.bar)}>
          {(["ok", "part", "none"] as const).map(
            (status) => n[status] > 0 && <i key={status} {...stylex.props(styles.barPart(n[status]), fill[status])} />,
          )}
        </span>
        <small {...stylex.props(styles.sectionTally)}>
          {n.ok}/{rows.length}
        </small>
      </summary>
      <ul {...stylex.props(styles.rows)}>
        {rows.map((row) => (
          <li key={row.feature} {...stylex.props(styles.row)}>
            <span>
              {row.feature}
              {row.note && <small {...stylex.props(styles.rowNote)}>{row.note}</small>}
            </span>
            <Chip status={row.status} small />
          </li>
        ))}
      </ul>
    </details>
  );
}

export default async function Features() {
  const rows = await inventory();
  const n = tally(rows);
  const sections = [...new Set(rows.map((r) => r.section))].map((name) => (
    <Section key={name} name={name} rows={rows.filter((r) => r.section === name)} />
  ));
  const half = Math.ceil(sections.length / 2);

  return (
    <main {...stylex.props(ui.wrap)}>
      <Nav current="features" />
      <header {...stylex.props(styles.head)}>
        <div>
          <span {...stylex.props(ui.label)}>Features</span>
          <h1 {...stylex.props(styles.title)}>
            Arc’s ideas,
            <br />
            <i>working in Ody.</i>
          </h1>
          <p {...stylex.props(ui.lede)}>
            Each one is checked on the live engine before it’s listed as working. Where Ody only has part of a feature,
            the card says what’s missing.
          </p>
        </div>
        <div {...stylex.props(styles.counts)}>
          <Count label="work today">{n.ok}</Count>
          <Count label="in part">{n.part}</Count>
          <Count label="not yet">{n.none}</Count>
        </div>
      </header>

      <nav {...stylex.props(styles.jump)}>
        {CHAPTERS.map((chapter) => (
          <a key={chapter.id} {...stylex.props(styles.jumpLink)} href={`#${chapter.id}`}>
            {chapter.name}
          </a>
        ))}
        <a {...stylex.props(styles.jumpLink)} href="#everything">
          Everything else
        </a>
      </nav>

      {CHAPTERS.map((chapter) => (
        <section {...stylex.props(styles.chapter)} id={chapter.id} key={chapter.id}>
          <span {...stylex.props(ui.label, styles.chapterLabel)}>{chapter.name}</span>
          <h2 {...stylex.props(styles.chapterTitle)}>{chapter.title}</h2>
          <div {...stylex.props(styles.grid)}>
            {chapter.cards.map((card, i) => {
              // The first card is wide, and so is the last when it would otherwise sit alone in its row.
              const wide = i === 0 || (chapter.cards.length % 2 === 0 && i === chapter.cards.length - 1);
              return (
                <article {...stylex.props(styles.card, wide && styles.cardWide)} id={card.id} key={card.id}>
                  <div>
                    <div {...stylex.props(styles.cardHead)}>
                      <span {...stylex.props(ui.label)}>{chapter.name}</span>
                      <Chip status={card.status} />
                    </div>
                    <h3 {...stylex.props(styles.cardTitle, wide && styles.cardTitleWide)}>{card.title}</h3>
                    <p {...stylex.props(styles.cardText, wide && styles.cardTextWide)}>{card.text}</p>
                    {card.note && <div {...stylex.props(styles.cardNote)}>{card.note}</div>}
                  </div>
                  <div {...stylex.props(styles.visual, wide && styles.visualWide)}>
                    <Media id={card.id} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section {...stylex.props(styles.chapter)} id="everything">
        <span {...stylex.props(ui.label, styles.chapterLabel)}>Everything else</span>
        <h2 {...stylex.props(styles.chapterTitle)}>All {rows.length} of Arc’s features, row by row.</h2>
        <p {...stylex.props(ui.lede, styles.chapterLede)}>
          This list is read from the{" "}
          <a {...stylex.props(styles.inlineLink)} href={INVENTORY}>
            feature inventory
          </a>{" "}
          in the Ody repository each time the site is built.
        </p>
        <div {...stylex.props(styles.rest)}>
          <div>{sections.slice(0, half)}</div>
          <div>{sections.slice(half)}</div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
