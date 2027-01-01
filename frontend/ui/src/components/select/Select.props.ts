import type { Ref } from "react";
import type { SelectProps as AriaSelectProps } from "react-aria-components";
import type { DataAttributes, FieldProps } from "../../foundations/props";

/**
 * One option of a select or a multiselect. The caller's objects may carry anything else besides; the chosen ones are
 * recognised by their value, so an object rebuilt from the server still matches.
 */
export interface SelectOption {
  value: string;
  label: string;
  isDisabled?: boolean;
}

// The React Aria props this select offers; add a name here when a new one is needed.
type AriaPickedSelectProps = Pick<AriaSelectProps, "autoFocus">;

export interface SelectProps<T extends SelectOption> extends FieldProps, AriaPickedSelectProps, DataAttributes {
  /** The caller's objects, in the order the list shows them. */
  options: T[];
  /**
   * The chosen option, held by the caller; null is no choice, and so is a value that is not among the options, such
   * as a subcategory after its category changed: the select shows none and a form sends "", but the caller's state
   * keeps the old one until the caller clears it. Leave it out to let the select hold its own. A choice kept as a
   * plain value is passed as its option: options.find((option) => option.value === chosen) ?? null.
   */
  value?: T | null;
  defaultValue?: T | null;
  /** The chosen option itself, or null. */
  onChange?: (option: T | null) => void;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  /** The button that opens the list; the data-* attributes go there too. */
  ref?: Ref<HTMLButtonElement>;
}
