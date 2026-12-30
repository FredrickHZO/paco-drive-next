import { useState } from "react";
import { NumberField as AriaNumberField } from "react-aria-components";
import type { NumberFieldStateOptions } from "react-stately";
import { IconNameEnum } from "../../primitives/icon/Icon.enums";
import { FieldButton } from "../internal/field-button/FieldButton";
import { FieldFrame } from "../internal/field-frame/FieldFrame";
import type { NumberFieldProps } from "./NumberField.props";

// React Aria rounds a confirmed number to the step on its own, and a held value only on screen. "validate" turns that
// off; this field keeps the number as typed and only brings it back within the limits. React Aria's field reads the
// option, though only its state's types list it.
const KEEP_AS_TYPED: Pick<NumberFieldStateOptions, "commitBehavior"> = { commitBehavior: "validate" };

export const NumberField = ({
  label,
  value,
  defaultValue,
  onChange,
  placeholder,
  helpText,
  isInvalid = false,
  errors,
  marking = "none",
  markingText,
  unit,
  showSteppers = false,
  ...props
}: NumberFieldProps) => {
  // The field always holds the value it shows, so a number brought within the limits is the one on screen too.
  const [ownValue, setOwnValue] = useState<number | null>(defaultValue ?? null);

  const currentValue = value !== undefined ? value : ownValue;
  // React Aria marks an empty field with NaN; callers get and give null instead.
  const shownValue = currentValue === null ? Number.NaN : currentValue;
  const isDisabled = props.isDisabled ?? false;

  const keepWithinLimits = (number: number) => {
    const aboveMinimum = props.minValue !== undefined ? Math.max(number, props.minValue) : number;
    return props.maxValue !== undefined ? Math.min(aboveMinimum, props.maxValue) : aboveMinimum;
  };

  const confirmValue = (number: number) => {
    const confirmed = Number.isNaN(number) ? null : keepWithinLimits(number);
    setOwnValue(confirmed);
    onChange?.(confirmed);
  };

  const steppers = showSteppers ? (
    <>
      <FieldButton
        slot="decrement"
        icon={IconNameEnum.Minus}
      />

      <FieldButton
        slot="increment"
        icon={IconNameEnum.Plus}
      />
    </>
  ) : null;

  // The wheel never changes the number, so scrolling the page cannot change it by mistake.
  return (
    <AriaNumberField
      {...props}
      {...KEEP_AS_TYPED}
      value={shownValue}
      onChange={confirmValue}
      isInvalid={isInvalid}
      validationBehavior="aria"
      isWheelDisabled
    >
      <FieldFrame
        label={label}
        marking={marking}
        markingText={markingText}
        helpText={helpText}
        isInvalid={isInvalid}
        errors={errors}
        isDisabled={isDisabled}
        placeholder={placeholder}
        unit={unit}
        trailing={steppers}
      />
    </AriaNumberField>
  );
};
