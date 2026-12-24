"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ClipAsset } from "@/lib/clips";
import { DOCS, REPO } from "@/lib/site";
import { Guide } from "./Guide";
import { Films, Playing } from "./Guide/Demo";
import { Search } from "./Search";

export function Explorer({ clips, download }: { clips: Record<string, ClipAsset>; download: string }) {
  const [query, setQuery] = useState("");
  const header = useRef<HTMLInputElement>(null);
  const playing = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (event.key === "Escape" && event.target === header.current) {
        event.preventDefault();
        setQuery("");
        return;
      }
      if (event.key !== "/" || event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)
        return;
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "instant" });
      header.current?.focus({ preventScroll: true });
      header.current?.select();
    }
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, []);

  const searching = Boolean(query.trim());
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
          <a href={REPO}>GitHub ↗</a>
        </div>
        <div className="right">
          <Search input={header} value={query} onChange={setQuery} />
        </div>
      </nav>
      <Films value={clips}>
        <Playing value={playing}>
          <Guide query={query.trim()} />
        </Playing>
      </Films>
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
