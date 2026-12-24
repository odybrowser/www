import type { Ref } from "react";
import { Icon, Keys } from "./Icon";
export function Search({
  value,
  onChange,
  input,
}: {
  value: string;
  onChange: (value: string) => void;
  input: Ref<HTMLInputElement>;
}) {
  return (
    <label className="field">
      <Icon name="search" />
      <input
        ref={input}
        type="search"
        aria-label="Search all features"
        placeholder="Search all features"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <Keys value="/" />
    </label>
  );
}
