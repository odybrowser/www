import type { ReactNode } from "react";
import { INVENTORY } from "@/lib/site";
import type { Group } from "../catalog";
import { Icon, Keys } from "../Icon";
import type { SelectTopic } from "../Topics";
import { results } from "./search";

type Props = {
  groups: Group[];
  query: string;
  topic: string;
  filter: string;
  searching: boolean;
  select: SelectTopic;
  onTopic: (topic: string) => void;
  onFilter: (filter: string) => void;
  reset: () => void;
  back: () => void;
  children: ReactNode;
};
const count = (groups: Group[]) => groups.reduce((sum, g) => sum + g.entries.length, 0);

export function Directory({
  groups,
  query,
  topic,
  filter,
  searching,
  select,
  onTopic,
  onFilter,
  reset,
  back,
  children,
}: Props) {
  const available = groups.filter((g) => g.id !== "missing");
  const matches = results(groups, query, topic, filter);
  const total = count(matches);
  return (
    <section className="directory" id="index" tabIndex={-1} aria-label="Feature index">
      {!searching && (
        <>
          <div className="idxlead">
            <h2 className="headline">
              All <i>features.</i>
            </h2>
            <p>Explore {count(available)} actions and settings in Ody for Mac. Shortcuts use the default keys.</p>
          </div>
          <div className="jump">
            {available.map((g) => (
              <a
                key={g.id}
                href={`#group-${g.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  select(g.id, e.currentTarget);
                }}
              >
                <Icon name={g.icon} />
                <b>{g.title}</b>
                <small>{g.entries.length}</small>
              </a>
            ))}
          </div>
        </>
      )}
      <div className="dock" id="browse" tabIndex={-1}>
        <div className="filterbar">
          {!searching && children}
          <select aria-label="Choose a topic" className="group" value={topic} onChange={(e) => onTopic(e.target.value)}>
            <option value="">All topics</option>
            {available.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>
          <select
            aria-label="Choose feature type"
            className="kind"
            value={filter}
            onChange={(e) => onFilter(e.target.value)}
          >
            <option value="">All entries</option>
            <option value="keys">With shortcuts</option>
            <option value="part">With limits</option>
            <option value="none">Not confirmed</option>
          </select>
          <button type="button" className={searching ? "backguide" : "backtop"} onClick={back}>
            {searching ? "Back to guide" : topic ? "Go back ↑" : "Back to top ↑"}
          </button>
        </div>
        <div className="info">
          <span role="status">
            {total} {total === 1 ? "entry" : "entries"}
          </span>
          {(query || topic || filter) && (
            <button type="button" className="clear" onClick={reset}>
              Clear filters
            </button>
          )}
        </div>
      </div>
      {!total && (
        <div className="norows">
          <h2>Try a different search.</h2>
          <p>Try “lost tab”, “import”, “side by side” or “screen share”.</p>
        </div>
      )}
      {matches.map((g) => (
        <section key={g.id} id={`group-${g.id}`} className="collection">
          <div className="listtitle">
            <h2>{g.title}</h2>
            <small>{g.entries.length}</small>
          </div>
          <div className="records">
            {g.entries.map((entry) => (
              <article key={entry.title} className="rec">
                <div className="cap">
                  <h3>{entry.title}</h3>
                  {entry.keys && <Keys value={entry.keys} />}
                </div>
                <p>{entry.description}</p>
                {entry.status === "part" && entry.note && entry.description !== entry.note && (
                  <details>
                    <summary>Scope and verification</summary>
                    <p>{entry.note}</p>
                  </details>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
      <div className="limitations">
        <h3>Looking for something else?</h3>
        <p>
          Ody doesn’t offer cross-device sidebar sync, hosted folder sharing or AI link summaries. Search also shows
          features the inventory hasn’t confirmed.
        </p>
        <a href={INVENTORY}>View the full inventory on GitHub ↗</a>
      </div>
    </section>
  );
}
