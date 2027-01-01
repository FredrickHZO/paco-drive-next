import type { Key } from "react-aria-components";
import { Select as AriaSelect } from "react-aria-components";
import { isInError } from "../../foundations/props";
import { SelectFrame } from "../internal/select-frame/SelectFrame";
import type { SelectProps } from "./Select.props";

export const Select = ({
  label,
  helpText,
  errors,
  isRequired = false,
  hasAsterisk,
  optionalText,
  isDisabled = false,
  name,
  onFocus,
  onBlur,
  value,
  defaultValue,
  onChange,
  autoFocus,
  placeholder,
  options,
}: SelectProps) => {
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
      name={name}
      value={value}
      defaultValue={defaultValue}
      onChange={changeValue}
      onFocus={onFocus}
      onBlur={onBlur}
      autoFocus={autoFocus}
      isDisabled={isDisabled}
      isRequired={isRequired}
      isInvalid={isInError(errors)}
      validationBehavior="aria"
    >
      <SelectFrame
        label={label}
        isRequired={isRequired}
        hasAsterisk={hasAsterisk}
        optionalText={optionalText}
        helpText={helpText}
        errors={errors}
        isDisabled={isDisabled}
        options={options}
        isMultiple={false}
        renderValue={renderValue}
      />
    </AriaSelect>
  );
};
