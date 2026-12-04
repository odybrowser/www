import type { Metadata } from "next";
import { Footer, Nav } from "@/components/chrome";
import { Media } from "@/components/Media";
import { CHAPTERS, CHIP } from "@/lib/features";
import { inventory, type Row, tally } from "@/lib/inventory";
import { INVENTORY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features",
  description: "Which of Arc’s features work in Ody today, which work in part, and which aren’t built yet.",
};

function Section({ name, rows }: { name: string; rows: Row[] }) {
  const n = tally(rows);
  return (
    <details>
      <summary>
        <span>{name.replace(/:.*/, "")}</span>
        <span className="stackbar">
          {(["ok", "part", "none"] as const).map(
            (status) => n[status] > 0 && <i key={status} style={{ flex: n[status], background: `var(--${status})` }} />,
          )}
        </span>
        <small>
          {n.ok}/{rows.length}
        </small>
      </summary>
      <ul>
        {rows.map((row) => (
          <li key={row.feature}>
            <span>
              {row.feature}
              {row.note && <small>{row.note}</small>}
            </span>
            <span className={`chip ${row.status}`}>{CHIP[row.status]}</span>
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
    <main className="wrap">
      <Nav current="features" />
      <header className="fhead">
        <div>
          <span className="label">Features</span>
          <h1>
            Arc’s ideas,
            <br />
            <i>working in Ody.</i>
          </h1>
          <p className="lede">
            Each one is checked on the live engine before it’s listed as working. Where Ody only has part of a feature,
            the card says what’s missing.
          </p>
        </div>
        <div className="big3">
          <div>
            <b>{n.ok}</b>
            <span>work today</span>
          </div>
          <div>
            <b>{n.part}</b>
            <span>in part</span>
          </div>
          <div>
            <b>{n.none}</b>
            <span>not yet</span>
          </div>
        </div>
      </header>

      <nav className="jump">
        {CHAPTERS.map((chapter) => (
          <a key={chapter.id} href={`#${chapter.id}`}>
            {chapter.name}
          </a>
        ))}
        <a href="#everything">Everything else</a>
      </nav>

      {CHAPTERS.map((chapter) => (
        <section className="chapter" id={chapter.id} key={chapter.id}>
          <span className="label">{chapter.name}</span>
          <h2>{chapter.title}</h2>
          <div className="grid">
            {chapter.cards.map((card, i) => {
              // The first card is wide, and so is the last when it would otherwise sit alone in its row.
              const wide = i === 0 || (chapter.cards.length % 2 === 0 && i === chapter.cards.length - 1);
              return (
                <article className={wide ? "card wide" : "card"} id={card.id} key={card.id}>
                  <div>
                    <div className="head">
                      <span className="label">{chapter.name}</span>
                      <span className={`chip ${card.status}`}>{CHIP[card.status]}</span>
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                    {card.note && <div className="note">{card.note}</div>}
                  </div>
                  <div className="v">
                    <Media id={card.id} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section className="chapter" id="everything">
        <span className="label">Everything else</span>
        <h2>All {rows.length} of Arc’s features, row by row.</h2>
        <p className="lede">
          This list is read from the <a href={INVENTORY}>feature inventory</a> in the Ody repository each time the site
          is built.
        </p>
        <div className="rest">
          <div>{sections.slice(0, half)}</div>
          <div>{sections.slice(half)}</div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
