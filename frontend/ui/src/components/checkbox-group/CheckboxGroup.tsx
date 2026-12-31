import { CheckboxGroup as AriaCheckboxGroup } from "react-aria-components";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./CheckboxGroup.css";
import type { CheckboxGroupProps } from "./CheckboxGroup.props";

// A label over several checkboxes and one line under them. Its value is the list of the checked boxes' values.
export const CheckboxGroup = ({
  label,
  marking = "none",
  markingText,
  helpText,
  isInvalid = false,
  errors,
  children,
  ...props
}: CheckboxGroupProps) => (
  <AriaCheckboxGroup
    {...props}
    isInvalid={isInvalid}
    validationBehavior="aria"
    className={styles.root}
  >
    {label !== undefined &&
      <FieldLabel
        label={label}
        marking={marking}
        markingText={markingText}
      />
    }

    <div className={styles.items}>
      {children}
    </div>

    <FieldMessages
      helpText={helpText}
      errors={errors}
    />
  </AriaCheckboxGroup>
);
