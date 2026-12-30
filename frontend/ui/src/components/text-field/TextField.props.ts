import type { TextFieldProps as AriaTextFieldProps } from "react-aria-components";
import type { FieldMarking } from "../internal/field-label/FieldLabel.props";
import type { TextFieldTypeEnum } from "./TextField.enums";

// The React Aria props this field offers; add a name here when a new one is needed.
type AriaPickedTextFieldProps = Pick<
  AriaTextFieldProps,
  "name" | "defaultValue" | "autoFocus" | "autoComplete" | "maxLength" | "isDisabled" | "isReadOnly" | "isRequired" | "onBlur"
>;

export type TextFieldProps = AriaPickedTextFieldProps & {
  label?: string;
  // Held by the caller; null is an empty field. Leave it out to let the field hold its own value.
  value?: string | null;
  onChange?: (value: string) => void;
  placeholder?: string | null;
  helpText?: string;
  isInvalid?: boolean;
  errors?: string[];
  marking?: FieldMarking;
  markingText?: string;
  type?: TextFieldTypeEnum;
  // Only for passwords: the eye that shows and hides the text.
  showPasswordToggle?: boolean;
};
