import type { ReactNode } from "react";

import type { FieldMarking } from "../field-label/FieldLabel.props";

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
  // The first thing in the box: a text input by default, or the field's own control, such as a select's button.
  control?: ReactNode;
  // Only for the default text input.
  placeholder?: string | null;
  // Text after the box, such as "GB" or "days".
  unit?: string;
  // Controls at the end of the box, after the warning icon: the password eye, the − and + buttons.
  trailing?: ReactNode;
};
