import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { type RefObject, useEffect } from "react";
import { DOCS, REPO } from "@/lib/site";
import { styles } from "./styles";

type Props = {
  input: RefObject<HTMLInputElement | null>;
  query: string;
  filtering: boolean;
  onChange: (value: string) => void;
};

export function Search({ input, query, filtering, onChange }: Props) {
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || document.querySelector("dialog[open]"))
        return;
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "instant" });
      input.current?.focus();
      input.current?.select();
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, [input]);

  return (
    <header {...stylex.props(styles.header, filtering && styles.filtered)}>
      <nav aria-label="Main" {...stylex.props(styles.nav, filtering && styles.hideNav)}>
        <Link href="/" {...stylex.props(styles.logo)}>
          <img src="/icon.png" alt="" width="36" height="36" {...stylex.props(styles.mark)} />
          Ody
        </Link>
        <Link href="/features/" aria-current="page" {...stylex.props(styles.current)}>
          Features
        </Link>
        <a href={DOCS}>Docs ↗</a>
        <a href={REPO}>GitHub ↗</a>
      </nav>
      <search {...stylex.props(styles.field, filtering && styles.open)}>
        <svg
          viewBox="0 0 24 24"
          width="18"
          {...stylex.props(styles.icon)}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="8" />
          <path d="m16 16 6 6" strokeLinecap="round" />
        </svg>
        <input
          ref={input}
          aria-label="Search features"
          aria-keyshortcuts="/"
          placeholder="Search features"
          value={query}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              onChange("");
              event.currentTarget.blur();
            }
          }}
          {...stylex.props(styles.input, !!query && styles.filled)}
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear query"
            onClick={() => {
              onChange("");
              input.current?.focus();
            }}
            {...stylex.props(styles.clear)}
          >
            ×
          </button>
        ) : (
          <kbd {...stylex.props(styles.key)}>/</kbd>
        )}
      </search>
    </header>
  );
}
