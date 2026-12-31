import type { SelectProps as AriaSelectProps } from "react-aria-components";
import type { FieldMarking } from "../internal/field-label/FieldLabel.props";
import type { ListOption } from "../internal/list-box/ListBox.props";

// The React Aria props this multiselect offers; add a name here when a new one is needed.
type AriaPickedMultiselectProps = Pick<AriaSelectProps, "name" | "isDisabled" | "isRequired" | "autoFocus">;

export type MultiselectProps = AriaPickedMultiselectProps & {
  label?: string;
  // Held by the caller; an empty list is no choice. Leave it out to let the field hold its own value.
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  // Shown while nothing is chosen.
  placeholder?: string;
  // "chips" (the default): one tag per choice; "count": one tag with the number of choices.
  display?: "chips" | "count";
  // With chips, how many show before the rest fold into "+N".
  chipLimit?: number;
  helpText?: string;
  isInvalid?: boolean;
  errors?: string[];
  marking?: FieldMarking;
  markingText?: string;
  options: ListOption[];
};
