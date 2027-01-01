import type { Ref } from "react";
import type { DataAttributes, FieldProps } from "../../foundations/props";

/**
 * One color to choose: its name and the two colors its swatch shows, any CSS color. The caller's objects may carry
 * anything else besides; the chosen one is recognised by its value.
 */
export interface SwatchOption {
  value: string;
  label: string;
  color: string;
  highlight: string;
}

export interface SwatchPickerProps<T extends SwatchOption> extends FieldProps, DataAttributes {
  /** The caller's objects, one tile each, in this order. */
  options: T[];
  /**
   * The chosen option, held by the caller; null is none yet, and so is a value that is not among the options. Leave it
   * out to let the picker hold its own.
   */
  value?: T | null;
  defaultValue?: T | null;
  /** The chosen option itself; once one is chosen, one always is. */
  onChange?: (option: T) => void;
  /** Off by default. */
  isReadOnly?: boolean;
  /** The group of tiles; the data-* attributes go there too. */
  ref?: Ref<HTMLDivElement>;
}
