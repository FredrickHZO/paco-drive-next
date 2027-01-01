import type { ReactNode, Ref } from "react";
import type { DataAttributes, FieldErrors, Truncation } from "../../../foundations/props";

export interface FieldFrameProps {
  label?: string;
  /** The field's choice, for its label, help, errors and options. */
  isTruncated: Truncation;
  /** Off by default. */
  isRequired?: boolean;
  /** On by default. */
  hasAsterisk?: boolean;
  optionalText?: string;
  helpText?: string;
  /** Each one on its own line, in place of the help text; with any, the box shows the error. */
  errors?: FieldErrors;
  isDisabled: boolean;
  /** The first thing in the box: a text input by default, or the field's own control, such as a select's button. */
  control?: ReactNode;
  /** Only for the default text input. */
  placeholder?: string;
  /** The field's ref and data-* attributes, for the default text input. */
  inputRef?: Ref<HTMLInputElement>;
  inputData?: DataAttributes;
  /** Text after the box, such as "kg" or "days". */
  unit?: string;
  /** Controls at the end of the box, after the warning icon: the password eye, the − and + buttons. */
  trailing?: ReactNode;
}
