export interface FieldLabelProps {
  label: string;
  // The red asterisk after the label, unless hasAsterisk is false. Off by default.
  isRequired?: boolean;
  // On by default.
  hasAsterisk?: boolean;
  // Shown after the label of a field that is not required, such as "(optional)".
  optionalText?: string;
  // "span" where the control is already a <label>, such as a switch, which cannot hold another one.
  elementType?: "label" | "span";
}
