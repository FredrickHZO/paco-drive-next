// What the label says about filling the field: nothing, a red asterisk, or the caller's text such as "(optional)".
export type FieldMarking = "none" | "required" | "optional";

export type FieldLabelProps = {
  label: string;
  marking: FieldMarking;
  // Shown after the label when the marking is "optional".
  markingText?: string;
  // "span" where the control is already a <label>, such as a switch, which cannot hold another one.
  elementType?: "label" | "span";
};
