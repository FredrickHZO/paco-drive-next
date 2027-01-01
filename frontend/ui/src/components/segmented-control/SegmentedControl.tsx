import { Radio, RadioGroup } from "react-aria-components";
import { choiceKey, isInError } from "../../foundations/props";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import { Tooltip } from "../../primitives/internal/tooltip/Tooltip";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./SegmentedControl.css";
import type { SegmentedControlProps, SegmentedOption, SegmentProps } from "./SegmentedControl.props";

/** One segment of a segmented control: its text, or its icon alone with the name as a tooltip. */
const Segment = ({ option, isDisabled, isTruncated }: SegmentProps) => {
  const isOptionDisabled = isDisabled || option.isDisabled === true;

  if (option.icon === undefined) {
    return (
      <Radio
        value={option.value}
        isDisabled={option.isDisabled}
        className={styles.segment}
      >
        <OverflowText isTruncated={isTruncated}>
          {option.label}
        </OverflowText>
      </Radio>
    );
  }

  return (
    <Tooltip
      label={option.label}
      isDisabled={isOptionDisabled}
    >
      <Radio
        value={option.value}
        isDisabled={option.isDisabled}
        aria-label={option.label}
        className={styles.segment}
      >
        <Icon name={option.icon} />
      </Radio>
    </Tooltip>
  );
};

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
