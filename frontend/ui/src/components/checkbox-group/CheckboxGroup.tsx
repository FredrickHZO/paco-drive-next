import { CheckboxGroup as AriaCheckboxGroup } from "react-aria-components";
import { isInError } from "../../foundations/props";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./CheckboxGroup.css";
import type { CheckboxGroupProps } from "./CheckboxGroup.props";

// A label over several checkboxes and one line under them. Its value is the list of the checked boxes' values.
export const CheckboxGroup = ({
  label,
  helpText,
  errors,
  isRequired = false,
  hasAsterisk,
  optionalText,
  isDisabled,
  name,
  onFocus,
  onBlur,
  value,
  defaultValue,
  onChange,
  isReadOnly,
  children,
}: CheckboxGroupProps) => (
  <AriaCheckboxGroup
    name={name}
    value={value}
    defaultValue={defaultValue}
    onChange={onChange}
    onFocus={onFocus}
    onBlur={onBlur}
    isDisabled={isDisabled}
    isReadOnly={isReadOnly}
    isRequired={isRequired}
    isInvalid={isInError(errors)}
    validationBehavior="aria"
    className={styles.root}
  >
    {label !== undefined &&
      <FieldLabel
        label={label}
        isRequired={isRequired}
        hasAsterisk={hasAsterisk}
        optionalText={optionalText}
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
