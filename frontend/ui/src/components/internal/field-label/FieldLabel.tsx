import { Label } from "react-aria-components";
import * as styles from "./FieldLabel.css";
import type { FieldLabelProps } from "./FieldLabel.props";

// The label of a field or a group, with the asterisk of a required field or the text of an optional one. React Aria
// ties it to the control around it.
export const FieldLabel = ({
  label,
  isRequired = false,
  hasAsterisk = true,
  optionalText,
  elementType = "label",
}: FieldLabelProps) => (
  <Label
    elementType={elementType}
    className={styles.root}
  >
    {label}

    {isRequired && hasAsterisk &&
      <span className={styles.asterisk}>
        {" *"}
      </span>
    }

    {!isRequired && optionalText !== undefined &&
      <span className={styles.optionalText}>
        {` ${optionalText}`}
      </span>
    }
  </Label>
);
