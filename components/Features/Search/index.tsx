import * as stylex from "@stylexjs/stylex";
import { type RefObject, useEffect } from "react";
import { styles } from "./styles";

type Props = {
  input: RefObject<HTMLInputElement | null>;
  query: string;
  total: number;
  onChange: (value: string) => void;
};

export function Search({ input, query, total, onChange }: Props) {
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || document.querySelector("dialog[open]"))
        return;
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
      event.preventDefault();
      input.current?.focus();
      input.current?.select();
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, [input]);

  return (
    <header {...stylex.props(styles.header)}>
      <h1 {...stylex.props(styles.title)}>
        Explore <i {...stylex.props(styles.ody)}>Ody.</i>
      </h1>
      <search {...stylex.props(styles.field)}>
        <svg viewBox="0 0 24 24" width="1.48em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="10" cy="10" r="8" />
          <path d="m16 16 6 6" strokeLinecap="round" />
        </svg>
        <input
          ref={input}
          aria-label="Search features"
          aria-keyshortcuts="/"
          placeholder={`Search all ${total} features`}
          value={query}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") onChange("");
          }}
          {...stylex.props(styles.input)}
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
