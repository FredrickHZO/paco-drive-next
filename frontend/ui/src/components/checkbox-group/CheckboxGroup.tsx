import { CheckboxGroup as AriaCheckboxGroup } from "react-aria-components";
import { choiceKeys, isInError } from "../../foundations/props";
import { Checkbox } from "../checkbox/Checkbox";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./CheckboxGroup.css";
import type { CheckboxGroupProps, CheckboxOption } from "./CheckboxGroup.props";

/** A label over several checkboxes and one line under them. Its value is the list of the checked options. */
export const CheckboxGroup = <T extends CheckboxOption>({
  label,
  helpText,
  errors,
  isRequired = false,
  hasAsterisk,
  optionalText,
  isDisabled,
  isTruncated = false,
  name,
  onFocus,
  onBlur,
  options,
  value,
  defaultValue,
  onChange,
  isReadOnly,
  ref,
  ...data
}: CheckboxGroupProps<T>) => {
  // The caller's own objects for the values React Aria hands back, in the group's order.
  const changeValues = (values: string[]) => {
    const checked = options.filter((option) => values.includes(option.value));
    onChange?.(checked);
  };

  return (
    <AriaCheckboxGroup
      {...data}
      ref={ref}
      name={name}
      value={choiceKeys(value, options)}
      defaultValue={choiceKeys(defaultValue, options)}
      onChange={changeValues}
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
          isTruncated={isTruncated}
          label={label}
          isRequired={isRequired}
          hasAsterisk={hasAsterisk}
          optionalText={optionalText}
        />
      }

      <div className={styles.items}>
        {options.map((option) =>
          <Checkbox
            isTruncated={isTruncated}
            key={option.value}
            value={option.value}
            isDisabled={option.isDisabled}
          >
            {option.label}
          </Checkbox>
        )}
      </div>

      <FieldMessages
        isTruncated={isTruncated}
        helpText={helpText}
        errors={errors}
      />
    </AriaCheckboxGroup>
  );
};
