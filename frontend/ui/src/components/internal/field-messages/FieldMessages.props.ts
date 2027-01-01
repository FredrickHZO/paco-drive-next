import type { FieldErrors } from "../../../foundations/props";

export interface FieldMessagesProps {
  helpText?: string;
  /** Each one on its own line, in place of the help text. */
  errors?: FieldErrors;
}
