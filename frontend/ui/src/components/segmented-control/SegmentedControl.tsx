import { RadioGroup } from "react-aria-components";
import { choiceKey, isInError } from "../../foundations/props";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import { Segment } from "../internal/segment/Segment";
import * as styles from "./SegmentedControl.css";
import type { SegmentedControlProps, SegmentedOption } from "./SegmentedControl.props";

/** One choice out of two to four. A radio group underneath, so the arrow keys move the choice. */
export const SegmentedControl = <T extends SegmentedOption>({
  label,
  helpText,
  errors,
  isRequired = false,
  hasAsterisk,
  optionalText,
  isDisabled = false,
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
}: SegmentedControlProps<T>) => {
  // The caller's own object for the value React Aria hands back.
  const changeValue = (chosenValue: string) => {
    const chosen = options.find((option) => option.value === chosenValue);
    if (chosen === undefined) {
      return;
    }
    onChange?.(chosen);
  };

  return (
    <RadioGroup
      {...data}
      ref={ref}
      name={name}
      value={choiceKey(value, options)}
      defaultValue={choiceKey(defaultValue, options)}
      onChange={changeValue}
      onFocus={onFocus}
      onBlur={onBlur}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
      isInvalid={isInError(errors)}
      validationBehavior="aria"
      orientation="horizontal"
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

      <div className={styles.segments}>
        {options.map((option) =>
          <Segment
            isTruncated={isTruncated}
            key={option.value}
            option={option}
            isDisabled={isDisabled}
          />
        )}
      </div>

      <FieldMessages
        isTruncated={isTruncated}
        helpText={helpText}
        errors={errors}
      />
    </RadioGroup>
  );
};
