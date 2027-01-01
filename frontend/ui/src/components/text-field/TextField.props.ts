import type { Ref } from "react";
import type { TextFieldProps as AriaTextFieldProps } from "react-aria-components";
import type { DataAttributes, FieldProps } from "../../foundations/props";

/** Each is the HTML input type, so a touch screen shows the matching keyboard. */
export type TextFieldType = "text" | "password" | "email" | "url" | "tel" | "search";

// The React Aria props this field offers; add a name here when a new one is needed.
type AriaPickedTextFieldProps = Pick<AriaTextFieldProps, "defaultValue" | "autoFocus" | "autoComplete" | "maxLength" | "isReadOnly">;

export interface TextFieldProps extends FieldProps, AriaPickedTextFieldProps, DataAttributes {
  /** Held by the caller; "" is an empty field. Leave it out to let the field hold its own value. */
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** "text" by default. */
  type?: TextFieldType;
  /** Only for passwords: the eye that shows and hides the text. On by default. */
  hasPasswordToggle?: boolean;
  /** The input itself, to focus it or to hand it to a form library; the data-* attributes go there too. */
  ref?: Ref<HTMLInputElement>;
}
