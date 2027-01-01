import type { Ref } from "react";
import type { NumberFieldProps as AriaNumberFieldProps } from "react-aria-components";
import type { DataAttributes, FieldProps } from "../../foundations/props";

// The React Aria props this field offers; add a name here when a new one is needed.
type AriaPickedNumberFieldProps = Pick<
  AriaNumberFieldProps,
  "minValue" | "maxValue" | "step" | "formatOptions" | "autoFocus" | "isReadOnly"
>;

export interface NumberFieldProps extends FieldProps, AriaPickedNumberFieldProps, DataAttributes {
  /** Held by the caller; null is an empty field. Leave it out to let the field hold its own value. */
  value?: number | null;
  /** Empty (null) by default. */
  defaultValue?: number | null;
  /** Fires when the number is confirmed (Enter, the arrows, − or +, leaving the field), not on every key. */
  onChange?: (value: number | null) => void;
  placeholder?: string;
  /** Text after the box, such as "GB" or "days". */
  unit?: string;
  /** The − and + buttons at the end of the box. Off by default. */
  hasSteppers?: boolean;
  /** The input itself, to focus it or to hand it to a form library; the data-* attributes go there too. */
  ref?: Ref<HTMLInputElement>;
}
