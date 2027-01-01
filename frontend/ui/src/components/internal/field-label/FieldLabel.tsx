import { Label } from "react-aria-components";
import { OverflowText } from "../../../primitives/internal/overflow-text/OverflowText";
import { FieldMark } from "../field-mark/FieldMark";
import * as styles from "./FieldLabel.css";
import type { FieldLabelProps } from "./FieldLabel.props";

/** The label of a field or a group, with its mark. React Aria ties it to the control around it. */
export const FieldLabel = ({
  label,
  isTruncated,
  isRequired,
  hasAsterisk,
  optionalText,
  elementType = "label",
}: FieldLabelProps) => (
  <Label
    elementType={elementType}
    className={styles.root}
  >
    <OverflowText
      isTruncated={isTruncated}
      after={
        <FieldMark
          isRequired={isRequired}
          hasAsterisk={hasAsterisk}
          optionalText={optionalText}
        />
      }
    >
      {label}
    </OverflowText>
  </Label>
);
