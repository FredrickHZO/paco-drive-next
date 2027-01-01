import { Label } from "react-aria-components";
import { FieldMark } from "../field-mark/FieldMark";
import * as styles from "./FieldLabel.css";
import type { FieldLabelProps } from "./FieldLabel.props";

/** The label of a field or a group, with its mark. React Aria ties it to the control around it. */
export const FieldLabel = ({ label, isRequired, hasAsterisk, optionalText, elementType = "label" }: FieldLabelProps) => (
  <Label
    elementType={elementType}
    className={styles.root}
  >
    {label}

    <FieldMark
      isRequired={isRequired}
      hasAsterisk={hasAsterisk}
      optionalText={optionalText}
    />
  </Label>
);
