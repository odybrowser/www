"use client";

import * as stylex from "@stylexjs/stylex";
import { type ReactNode, useRef, useState } from "react";
import { INVENTORY } from "@/lib/site";
import { Directory } from "./Directory";
import { type Entry, search } from "./entries";
import { PreviewDialog } from "./Postcard";
import { Search } from "./Search";
import { styles } from "./styles";

type Group = { name: string; entries: Entry[] };

export function Explorer({ groups, children }: { groups: Group[]; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState<Entry>();
  const [expanded, setExpanded] = useState<Entry>();
  const input = useRef<HTMLInputElement>(null);
  const entries = groups.flatMap((group) => group.entries);
  const filtering = Boolean(query.trim() || section || status);
  const results = filtering ? search(entries, query, section, status) : entries;
  const active = selected ?? results[0];

  function reset() {
    setQuery("");
    setSection("");
    setStatus("");
    setSelected(undefined);
    input.current?.focus();
  }

  function filter(category: string, support: string) {
    setSection(category);
    setStatus(support);
    setSelected(undefined);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <>
      <Search
        input={input}
        filtering={filtering}
        query={query}
        onChange={(value) => {
          setQuery(value);
          setSelected(undefined);
        }}
      />
      {!filtering && children}
      <div {...stylex.props(styles.wrap, styles.directory)}>
        <Directory
          groups={groups}
          results={results}
          section={section}
          status={status}
          filter={filter}
          active={filtering ? active : undefined}
          filtering={filtering}
          reset={reset}
          select={filtering ? setSelected : setExpanded}
        />
        <a {...stylex.props(styles.source)} href={INVENTORY}>
          View the feature inventory on GitHub ↗
        </a>
      </div>
      {expanded && <PreviewDialog entry={expanded} onClose={() => setExpanded(undefined)} />}
    </>
  );
}
