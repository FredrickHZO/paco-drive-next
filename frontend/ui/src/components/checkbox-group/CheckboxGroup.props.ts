import type { Ref } from "react";
import type { DataAttributes, FieldProps } from "../../foundations/props";

/**
 * One box of a checkbox group. The caller's objects may carry anything else besides; the checked ones are recognised
 * by their value.
 */
export interface CheckboxOption {
  value: string;
  label: string;
  isDisabled?: boolean;
}

/** With errors, every checkbox of the group turns red and the messages show under it. */
export interface CheckboxGroupProps<T extends CheckboxOption> extends FieldProps, DataAttributes {
  /** The caller's objects, one box each, in this order. */
  options: T[];
  /**
   * The checked options, held by the caller; an empty list is none. Leave it out to let the group hold its own.
   * Choices kept as plain values are passed as their options:
   * options.filter((option) => checked.includes(option.value)).
   */
  value?: T[];
  defaultValue?: T[];
  /** The checked options themselves, in the group's order. */
  onChange?: (options: T[]) => void;
  /** Off by default. */
  isReadOnly?: boolean;
  /** The group; the data-* attributes go there too. */
  ref?: Ref<HTMLDivElement>;
}
