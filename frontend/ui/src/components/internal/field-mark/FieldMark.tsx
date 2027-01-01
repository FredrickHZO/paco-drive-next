import * as styles from "./FieldMark.css";
import type { FieldMarkProps } from "./FieldMark.props";

/**
 * What follows a label: the red asterisk of a required field, or the text of one that is not, such as "(optional)".
 * The one owner of that rule, for a field's label and a checkbox's alike.
 */
export const FieldMark = ({ isRequired = false, hasAsterisk = true, optionalText }: FieldMarkProps) => {
  if (isRequired) {
    if (!hasAsterisk) {
      return null;
    }
    return (
      <span className={styles.asterisk}>
        {" *"}
      </span>
    );
  }

  if (optionalText === undefined) {
    return null;
  }
  return (
    <span className={styles.optionalText}>
      {` ${optionalText}`}
    </span>
  );
};
