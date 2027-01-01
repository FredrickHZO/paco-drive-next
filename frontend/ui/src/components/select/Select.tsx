import type { Key } from "react-aria-components";
import { Select as AriaSelect } from "react-aria-components";
import { choiceKey, isInError } from "../../foundations/props";
import type { SelectOption } from "../select/Select.props";
import { SelectFrame } from "../internal/select-frame/SelectFrame";
import type { SelectProps } from "./Select.props";

export const Select = <T extends SelectOption>({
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
  options,
  value,
  defaultValue,
  onChange,
  autoFocus,
  placeholder,
  ref,
  ...data
}: SelectProps<T>) => {
  // The caller's own object for the key React Aria hands back.
  const changeValue = (key: Key | null) => {
    const chosen = options.find((option) => option.value === key) ?? null;
    onChange?.(chosen);
  };

  // The chosen option's text, or the placeholder.
  const renderValue = (values: string[]) => {
    const chosen = options.find((option) => option.value === values[0]);
    return chosen === undefined ? placeholder : chosen.label;
  };

  return (
    <AriaSelect
      name={name}
      value={choiceKey(value, options)}
      defaultValue={choiceKey(defaultValue, options)}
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
        triggerRef={ref}
        triggerData={data}
      />
    </AriaSelect>
  );
};
