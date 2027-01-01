import { useState } from "react";
import { NumberField as AriaNumberField } from "react-aria-components";
import type { NumberFieldStateOptions } from "react-stately";
import { isInError } from "../../foundations/props";
import { FieldButton } from "../internal/field-button/FieldButton";
import { FieldFrame } from "../internal/field-frame/FieldFrame";
import type { NumberFieldProps } from "./NumberField.props";

// React Aria rounds a confirmed number to the step on its own, and a held value only on screen. "validate" turns that
// off; this field keeps the number as typed and only brings it back within the limits. React Aria's field reads the
// option, though only its state's types list it.
const KEEP_AS_TYPED: Pick<NumberFieldStateOptions, "commitBehavior"> = { commitBehavior: "validate" };

export const NumberField = ({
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
  value,
  defaultValue = null,
  onChange,
  placeholder,
  unit,
  hasSteppers = false,
  minValue,
  maxValue,
  step,
  formatOptions,
  autoFocus,
  isReadOnly,
  ref,
  ...data
}: NumberFieldProps) => {
  // The field always holds the value it shows, so a number brought within the limits is the one on screen too.
  const [ownValue, setOwnValue] = useState(defaultValue);

  const currentValue = value !== undefined ? value : ownValue;
  // React Aria marks an empty field with NaN; callers get and give null instead.
  const shownValue = currentValue === null ? Number.NaN : currentValue;

  const keepWithinLimits = (number: number) => {
    const aboveMinimum = minValue !== undefined ? Math.max(number, minValue) : number;
    return maxValue !== undefined ? Math.min(aboveMinimum, maxValue) : aboveMinimum;
  };

  const confirmValue = (number: number) => {
    const confirmed = Number.isNaN(number) ? null : keepWithinLimits(number);
    setOwnValue(confirmed);
    onChange?.(confirmed);
  };

  const steppers = hasSteppers ? (
    <>
      <FieldButton
        slot="decrement"
        icon="minus"
      />

      <FieldButton
        slot="increment"
        icon="plus"
      />
    </>
  ) : null;

  // The wheel never changes the number, so scrolling the page cannot change it by mistake.
  return (
    <AriaNumberField
      {...KEEP_AS_TYPED}
      name={name}
      value={shownValue}
      onChange={confirmValue}
      onFocus={onFocus}
      onBlur={onBlur}
      minValue={minValue}
      maxValue={maxValue}
      step={step}
      formatOptions={formatOptions}
      autoFocus={autoFocus}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
      isInvalid={isInError(errors)}
      validationBehavior="aria"
      isWheelDisabled
    >
      <FieldFrame
        isTruncated={isTruncated}
        label={label}
        isRequired={isRequired}
        hasAsterisk={hasAsterisk}
        optionalText={optionalText}
        helpText={helpText}
        errors={errors}
        isDisabled={isDisabled}
        placeholder={placeholder}
        inputRef={ref}
        inputData={data}
        unit={unit}
        trailing={steppers}
      />
    </AriaNumberField>
  );
};
