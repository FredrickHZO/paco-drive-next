import type { FieldErrors, Truncation } from "../../../foundations/props";

export interface FieldMessagesProps {
  helpText?: string;
  /** The field's choice, for the help. */
  isTruncated: Truncation;
  /** Each one on its own line, in place of the help text. */
  errors?: FieldErrors;
}
