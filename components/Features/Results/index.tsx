import * as stylex from "@stylexjs/stylex";
import { Fit } from "@/components/Fit";
import { Demo, Demos } from "../Demo";
import { type Entry, search } from "../entries";
import { SCENES } from "./Scenes";
import { styles } from "./styles";

function hasPreview({ status, detail, clip }: Entry) {
  return status === "ok" && !!(clip || detail?.image || (detail && SCENES[detail.id]));
}

function Card({ entry, wide }: { entry: Entry; wide: boolean }) {
  const { feature, detail, status, note, clip } = entry;
  const title = detail?.title ?? feature;
  const supported = status === "ok";
  const scene = supported && detail && SCENES[detail.id];
  const image = supported ? detail?.image : undefined;

  return (
    <article {...stylex.props(styles.card, hasPreview(entry) && styles.illustrated, wide && styles.wide)}>
      {clip ? (
        <Demo clip={clip} label={title} poster={image} style={styles.film} />
      ) : image ? (
        <img src={image} alt="" loading="lazy" {...stylex.props(styles.image)} />
      ) : scene ? (
        <div {...stylex.props(styles.drawing)}>
          <Fit w={800} h={500}>
            {scene}
          </Fit>
        </div>
      ) : null}
      <div {...stylex.props(styles.copy)}>
        <h2 {...stylex.props(styles.name, wide && styles.large)}>{title}</h2>
        {supported && detail?.text && <p {...stylex.props(styles.text)}>{detail.text}</p>}
        {status === "part" && (
          <p {...stylex.props(styles.text)}>
            <strong {...stylex.props(styles.partial)}>Partial support</strong> · {note}
          </p>
        )}
        {status === "none" && <p {...stylex.props(styles.text)}>Not confirmed in Ody</p>}
      </div>
    </article>
  );
}

export function Results({ entries, query }: { entries: Entry[]; query: string }) {
  const results = search(entries, query);
  const previews = results.filter(hasPreview);
  const compact = results.filter((entry) => !hasPreview(entry));
  const groups = [previews, compact];
  if (results[0] && !hasPreview(results[0])) groups.reverse();
  return (
    <section aria-label="Search results" {...stylex.props(styles.results)}>
      <h1 aria-live="polite" {...stylex.props(styles.heading)}>
        {results.length ? "Results for " : "No matches for "}
        <i {...stylex.props(styles.term)}>{query.trim()}</i>
      </h1>
      {!results.length && <p {...stylex.props(styles.text)}>Try “tabs”, “Peek” or “Spaces”.</p>}
      <Demos>
        {groups.map(
          (group) =>
            group.length > 0 && (
              <div
                key={group === previews ? "previews" : "compact"}
                {...stylex.props(styles.grid, group === previews && styles.gallery)}
              >
                {group.map((entry) => (
                  <Card
                    key={entry.section + entry.feature}
                    entry={entry}
                    wide={group === previews && group.length === 1}
                  />
                ))}
              </div>
            ),
        )}
      </Demos>
    </section>
  );
}
