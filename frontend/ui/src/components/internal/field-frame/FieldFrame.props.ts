import type { ReactNode } from "react";

// What the label says about filling the field: nothing, a red asterisk, or the caller's text such as "(optional)".
export type FieldMarking = "none" | "required" | "optional";

export type FieldFrameProps = {
  label?: string;
  marking: FieldMarking;
  // Shown after the label when the marking is "optional".
  markingText?: string;
  helpText?: string;
  isInvalid: boolean;
  // Each one on its own line, in place of the help text.
  errors?: string[];
  isDisabled: boolean;
  placeholder?: string | null;
  // Text after the box, such as "GB" or "days".
  unit?: string;
  // Controls at the end of the box, after the warning icon: the password eye, the − and + buttons.
  trailing?: ReactNode;
};
