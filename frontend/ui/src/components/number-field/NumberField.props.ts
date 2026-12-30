import type { NumberFieldProps as AriaNumberFieldProps } from "react-aria-components";
import type { FieldMarking } from "../internal/field-label/FieldLabel.props";

// The React Aria props this field offers; add a name here when a new one is needed.
type AriaPickedNumberFieldProps = Pick<
  AriaNumberFieldProps,
  | "name"
  | "defaultValue"
  | "minValue"
  | "maxValue"
  | "step"
  | "formatOptions"
  | "autoFocus"
  | "isDisabled"
  | "isReadOnly"
  | "isRequired"
  | "onBlur"
>;

export type NumberFieldProps = AriaPickedNumberFieldProps & {
  label?: string;
  // Held by the caller; null is an empty field. Leave it out to let the field hold its own value.
  value?: number | null;
  // Fires when the number is confirmed (Enter, the arrows, − or +, leaving the field), not on every key.
  onChange?: (value: number | null) => void;
  placeholder?: string | null;
  helpText?: string;
  isInvalid?: boolean;
  errors?: string[];
  marking?: FieldMarking;
  markingText?: string;
  // Text after the box, such as "GB" or "days".
  unit?: string;
  // The − and + buttons at the end of the box.
  showSteppers?: boolean;
};
