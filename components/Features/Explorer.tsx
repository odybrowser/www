"use client";

import { type ReactNode, useEffect, useState } from "react";
import type { Entry } from "./entries";
import { Results } from "./Results";
import { Search } from "./Search";

const sections: Record<string, string> = {
  sidebar: "Sidebar & tabs",
  links: "Air Traffic Control",
  media: "Media",
  tools: "Downloads and Library",
};

export function Explorer({ entries, children }: { entries: Entry[]; children: ReactNode }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    // Old directory bookmarks now open the matching cards.
    function followBookmark() {
      const id = window.location.hash.slice(1);
      const match = entries.find((entry) => entry.detail?.id === id);
      if (!id || document.getElementById(id)) return;
      if (id === "everything") {
        document.querySelector<HTMLInputElement>("search input")?.focus();
      } else if (match || Object.hasOwn(sections, id)) {
        setQuery(match?.detail?.title ?? sections[id]);
      }
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, [entries]);

  return (
    <>
      <Search query={query} onChange={setQuery} />
      {query.trim() ? <Results entries={entries} query={query} /> : children}
    </>
  );
}
