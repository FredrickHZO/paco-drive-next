import type { SelectProps as AriaSelectProps } from "react-aria-components";
import type { FieldMarking } from "../internal/field-label/FieldLabel.props";
import type { ListOption } from "../internal/list-box/ListBox.props";

// The React Aria props this select offers; add a name here when a new one is needed.
type AriaPickedSelectProps = Pick<AriaSelectProps, "name" | "isDisabled" | "isRequired" | "autoFocus">;

export type SelectProps = AriaPickedSelectProps & {
  label?: string;
  // Held by the caller; null is no choice. Leave it out to let the select hold its own value.
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  // Shown while nothing is chosen.
  placeholder?: string;
  helpText?: string;
  isInvalid?: boolean;
  errors?: string[];
  marking?: FieldMarking;
  markingText?: string;
  options: ListOption[];
};
