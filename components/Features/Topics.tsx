import { createContext, useContext } from "react";
import type { Group } from "./catalog";
import { Icon } from "./Icon";
export type SelectTopic = (id: string, origin: HTMLAnchorElement) => void;
export const Topics = createContext<{ groups: Group[]; select: SelectTopic } | null>(null);
export function TopicLink({ id }: { id: string }) {
  const context = useContext(Topics);
  const group = context?.groups.find((group) => group.id === id);
  if (!context || !group) return null;
  return (
    <a
      className="morelink"
      href={`#group-${id}`}
      onClick={(e) => {
        e.preventDefault();
        context.select(id, e.currentTarget);
      }}
    >
      {group.title}
      <span>{group.entries.length}</span>
      <Icon name="arrow" />
    </a>
  );
}
