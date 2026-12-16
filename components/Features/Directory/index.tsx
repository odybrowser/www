import * as stylex from "@stylexjs/stylex";
import { useEffect, useState } from "react";
import { category, type Entry, statuses } from "../entries";
import { Postcard } from "../Postcard";
import { dots, styles } from "./styles";

type Group = { name: string; entries: Entry[] };

type Props = {
  groups: Group[];
  results: Entry[];
  section: string;
  status: string;
  filter: (section: string, status: string) => void;
  filtering: boolean;
  active?: Entry;
  select: (entry: Entry) => void;
  reset: () => void;
};

const anchors: Record<string, string> = {
  "Sidebar, tabs and folders": "sidebar",
  "Air Traffic Control: link routing": "links",
  Media: "media",
  "Downloads and Library": "tools",
};
const priority = ["pinned", "favorites", "folders", "spaces", "themes", "profiles"];
function rank(entry: Entry) {
  const index = priority.indexOf(entry.detail?.id ?? "");
  return index === -1 ? priority.length : index;
}

function columns(groups: Group[]) {
  const left: Group[] = [];
  const right: Group[] = [];
  let difference = 0;
  for (const group of groups) {
    const size = group.entries.length + 1;
    if (difference <= 0) {
      left.push(group);
      difference += size;
    } else {
      right.push(group);
      difference -= size;
    }
  }
  return [left, right];
}

export function Directory({ groups, results, section, status, filter, filtering, active, select, reset }: Props) {
  const [inline, setInline] = useState(false);
  useEffect(() => {
    const narrow = matchMedia("(max-width: 820px)");
    const update = () => setInline(narrow.matches);
    update();
    narrow.addEventListener("change", update);
    return () => narrow.removeEventListener("change", update);
  }, []);
  const filters = (
    <div {...stylex.props(styles.filters, filtering && styles.resultFilters)}>
      <select
        aria-label="Category"
        value={section}
        onChange={(event) => filter(event.target.value, status)}
        {...stylex.props(styles.select, filtering && styles.simple)}
      >
        <option value="">All categories</option>
        {groups.map(({ name }) => (
          <option key={name} value={name}>
            {category(name)}
          </option>
        ))}
      </select>
      <select
        aria-label="Status"
        value={status}
        onChange={(event) => filter(section, event.target.value)}
        {...stylex.props(styles.select, filtering && styles.simple)}
      >
        <option value="">All statuses</option>
        {Object.entries(statuses).map(([key, name]) => (
          <option key={key} value={key}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );

  function row(entry: Entry) {
    const { feature, section, detail, status, note } = entry;
    const current = entry === active;
    return (
      <li key={section + feature} {...stylex.props(styles.item)}>
        <button
          type="button"
          id={!filtering && !detail?.caption ? detail?.id : undefined}
          aria-haspopup={filtering ? undefined : "dialog"}
          aria-pressed={filtering ? current : undefined}
          onClick={({ currentTarget }) => {
            select(entry);
            if (inline && filtering) requestAnimationFrame(() => currentTarget.scrollIntoView({ block: "nearest" }));
          }}
          {...stylex.props(styles.row, filtering && styles.result, current && styles.selected)}
        >
          <span>
            {filtering && <span {...stylex.props(styles.category)}>{category(section)}</span>}
            {detail?.title ?? feature}
            {note && !filtering && <span {...stylex.props(styles.note)}>{note}</span>}
          </span>
          <span {...stylex.props(styles.status)}>
            <span {...stylex.props(styles.dot, dots[status])} />
            {statuses[status]}
          </span>
        </button>
        {current && inline && (
          <div {...stylex.props(styles.inline)}>
            <Postcard entry={entry} />
          </div>
        )}
      </li>
    );
  }

  return (
    <section id="everything" {...stylex.props(filtering && styles.results)}>
      <div>
        <div {...stylex.props(!filtering && styles.heading, !filtering && styles.all)}>
          {filtering ? (
            <div {...stylex.props(styles.heading)}>
              <h2 aria-live="polite" {...stylex.props(styles.title, styles.count)}>
                {results.length} {results.length === 1 ? "result" : "results"}
              </h2>
              <button type="button" {...stylex.props(styles.reset)} onClick={reset}>
                {section || status ? "Clear all" : "Clear search"}
              </button>
            </div>
          ) : (
            <h2 {...stylex.props(styles.title)}>
              All features <span {...stylex.props(styles.total)}>({results.length})</span>
            </h2>
          )}
          {filters}
        </div>
        {!filtering ? (
          <div {...stylex.props(styles.columns)}>
            {columns(groups).map((column, i) => (
              <div key={i}>
                {column.map(({ name, entries }) => (
                  <section key={name} id={anchors[name]} {...stylex.props(styles.group)}>
                    <h3 {...stylex.props(styles.category)}>{category(name)}</h3>
                    <ul {...stylex.props(styles.list)}>{entries.toSorted((a, b) => rank(a) - rank(b)).map(row)}</ul>
                  </section>
                ))}
              </div>
            ))}
          </div>
        ) : results.length ? (
          <ul {...stylex.props(styles.list)}>{results.map(row)}</ul>
        ) : (
          <p>No matching features. Try a different search or clear the filters.</p>
        )}
      </div>
      {active && !inline && (
        <div {...stylex.props(styles.preview)} aria-live="polite">
          <Postcard key={active.feature} entry={active} />
        </div>
      )}
    </section>
  );
}
