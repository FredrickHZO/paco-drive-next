import type { Key } from "react-aria-components";
import { Select as AriaSelect } from "react-aria-components";
import { SelectFrame } from "../internal/select-frame/SelectFrame";
import type { SelectProps } from "./Select.props";

export const Select = ({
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
  options,
  ...props
}: SelectProps) => {
  const isDisabled = props.isDisabled ?? false;

  // React Aria's keys can be numbers; the options' values are strings.
  const changeValue = (key: Key | null) => {
    const changed = key === null ? null : String(key);
    onChange?.(changed);
  };

  // The chosen option's text, or the placeholder.
  const renderValue = (values: string[]) => {
    const chosen = options.find((option) => option.value === values[0]);
    return chosen === undefined ? placeholder : chosen.label;
  };

  return (
    <AriaSelect
      {...props}
      value={value}
      defaultValue={defaultValue}
      onChange={changeValue}
      isInvalid={isInvalid}
      validationBehavior="aria"
    >
      <SelectFrame
        label={label}
        marking={marking}
        markingText={markingText}
        helpText={helpText}
        isInvalid={isInvalid}
        errors={errors}
        isDisabled={isDisabled}
        options={options}
        isMultiple={false}
        renderValue={renderValue}
      />
    </AriaSelect>
  );
};
