import type { ListOption } from "../list-box/ListBox.props";

export type SelectionTagsProps = {
  // The chosen options, in the list's order.
  chosen: ListOption[];
  // "chips": one tag per choice, past the limit a "+N"; "count": one tag with the number.
  display: "chips" | "count";
  chipLimit: number;
  placeholder?: string;
};
