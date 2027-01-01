export interface FieldMarkProps {
  /** The red asterisk, unless hasAsterisk is false. Off by default. */
  isRequired?: boolean;
  /** On by default. */
  hasAsterisk?: boolean;
  /** Shown for a field that is not required, such as "(optional)". */
  optionalText?: string;
}
