import type { Ref } from "react";
import type { SelectProps as AriaSelectProps } from "react-aria-components";
import type { DataAttributes, FieldProps } from "../../foundations/props";
import type { SelectOption } from "../select/Select.props";

// The React Aria props this multiselect offers; add a name here when a new one is needed.
type AriaPickedMultiselectProps = Pick<AriaSelectProps, "autoFocus">;

/** "chips": one tag per choice, past the limit a "+N"; "count": one tag with the number of choices. */
export type MultiselectDisplay = "chips" | "count";

export interface MultiselectProps<T extends SelectOption>
  extends FieldProps,
    AriaPickedMultiselectProps,
    DataAttributes {
  /** The caller's objects, in the order the list shows them. */
  options: T[];
  /**
   * The chosen options, held by the caller; an empty list is no choice. Leave it out to let the field hold its own.
   * Choices kept as plain values are passed as their options:
   * options.filter((option) => chosen.includes(option.value)).
   */
  value?: T[];
  defaultValue?: T[];
  /** The chosen options themselves, in the list's order. */
  onChange?: (options: T[]) => void;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  /** "chips" by default. */
  display?: MultiselectDisplay;
  /** With chips, how many show before the rest fold into "+N"; 2 by default. */
  chipLimit?: number;
  /** The button that opens the list; the data-* attributes go there too. */
  ref?: Ref<HTMLButtonElement>;
}

/** @internal The props of SelectionTags, a part of the Multiselect only. */
export interface SelectionTagsProps {
  /** The chosen options, in the list's order. */
  chosen: SelectOption[];
  display: MultiselectDisplay;
  chipLimit: number;
  placeholder?: string;
}
