"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ClipAsset } from "@/lib/clips";
import { DOCS, REPO } from "@/lib/site";
import type { Group } from "./catalog";
import { Directory } from "./Directory";
import { Guide } from "./Guide";
import { Films, Playing } from "./Guide/Demo";
import { Icon } from "./Icon";
import { Search } from "./Search";
import { type SelectTopic, Topics } from "./Topics";

function go(id: string, focus = false) {
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    if (focus) target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  });
}

export function Explorer({
  groups,
  clips,
  download,
}: {
  groups: Group[];
  clips: Record<string, ClipAsset>;
  download: string;
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [filter, setFilter] = useState("");
  const [searching, setSearching] = useState(false);
  const header = useRef<HTMLInputElement>(null);
  const directory = useRef<HTMLInputElement>(null);
  const origin = useRef<HTMLAnchorElement | null>(null);
  const playing = useRef<HTMLVideoElement | null>(null);

  function clear() {
    setQuery("");
    setTopic("");
    setFilter("");
    setSearching(false);
    origin.current = null;
  }

  function back() {
    const link = origin.current;
    clear();
    if (link?.isConnected) {
      link.focus({ preventScroll: true });
      link.scrollIntoView({ block: "center", behavior: "instant" });
    } else {
      go("top");
    }
  }

  const select: SelectTopic = (id, link) => {
    clear();
    origin.current = link;
    setTopic(id);
    go("browse", true);
  };

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (event.key === "Escape" && event.target instanceof HTMLInputElement) {
        const top = event.target === header.current;
        event.preventDefault();
        clear();
        go(top ? "top" : "browse");
        return;
      }
      if (event.key !== "/" || event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement)
        return;
      event.preventDefault();
      const input =
        directory.current && directory.current.getBoundingClientRect().top < 150 ? directory.current : header.current;
      if (input === header.current) go("top");
      input?.focus({ preventScroll: true });
      input?.select();
    }
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, []);

  return (
    <div className={searching ? "site query" : "site"}>
      <nav id="top" aria-label="Main">
        <Link href="/" className="logo">
          <img src="/icon.png" width="32" height="32" alt="" />
          Ody
        </Link>
        <div className="links">
          <b aria-current="page">Features</b>
          <a href={DOCS}>Docs ↗</a>
          <a className="gh" href={REPO}>
            GitHub ↗
          </a>
        </div>
        <div className="right">
          <Search
            input={header}
            value={query}
            onChange={(value) => {
              if (!searching || !value.trim()) clear();
              setQuery(value);
              setSearching(Boolean(value.trim()));
            }}
          />
          <button
            type="button"
            className="idx"
            onClick={() => {
              clear();
              go("index", true);
            }}
          >
            <Icon name="list" />
            All features
          </button>
        </div>
      </nav>
      {!searching && (
        <Topics value={{ groups, select }}>
          <Films value={clips}>
            <Playing value={playing}>
              <Guide />
            </Playing>
          </Films>
        </Topics>
      )}
      <Directory
        groups={groups}
        query={query}
        topic={topic}
        filter={filter}
        searching={searching}
        select={select}
        onTopic={(id) => {
          setTopic(id);
          if (filter === "none") setFilter("");
          go(searching ? "top" : "browse");
        }}
        onFilter={(value) => {
          setFilter(value);
          if (value === "none") setTopic("");
          go(searching ? "top" : "browse");
        }}
        reset={() => {
          clear();
          go(searching ? "top" : "browse");
        }}
        back={back}
      >
        <Search
          value={query}
          onChange={(value) => {
            setQuery(value);
            go("browse");
          }}
          input={directory}
        />
      </Directory>
      {!searching && (
        <section className="sunset">
          <img loading="lazy" src="/features/evening.webp" alt="" />
          <div>
            <div className="logo">
              <img src="/icon.png" alt="" width="32" height="32" />
              Ody
            </div>
            <h2 className="headline">
              Ready to <i>set sail?</i>
            </h2>
            <a className="download" href={download}>
              Get Ody for Mac ↗
            </a>
          </div>
          <div className="last">
            <a href="#top">Back to top ↑</a>
          </div>
        </section>
      )}
    </div>
  );
}
