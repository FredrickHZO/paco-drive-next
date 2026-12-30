import { Label } from "react-aria-components";
import * as styles from "./FieldLabel.css";
import type { FieldLabelProps } from "./FieldLabel.props";

// The label of a field or a group, with its marking. React Aria ties it to the control around it.
export const FieldLabel = ({ label, marking, markingText, elementType = "label" }: FieldLabelProps) => (
  <Label
    elementType={elementType}
    className={styles.root}
  >
    {label}

    {marking === "required" &&
      <span className={styles.asterisk}>
        {" *"}
      </span>
    }

    {marking === "optional" && markingText !== undefined &&
      <span className={styles.markingText}>
        {` ${markingText}`}
      </span>
    }
  </Label>
);
