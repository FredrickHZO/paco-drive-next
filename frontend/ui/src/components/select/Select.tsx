import type { Key } from "react-aria-components";
import { Select as AriaSelect } from "react-aria-components";
import { isInError } from "../../foundations/props";
import type { SelectOption } from "../select/Select.props";
import { SelectFrame } from "../internal/select-frame/SelectFrame";
import type { SelectProps } from "./Select.props";

// React Aria holds the chosen option by its value: undefined leaves the select on its own, null is no choice. A
// value that is not among the options counts as no choice, so what the box shows is what a form sends.
const keyOf = (option: SelectOption | null | undefined, options: SelectOption[]) => {
  if (option === undefined) {
    return undefined;
  }
  const isOffered = option !== null && options.some((offered) => offered.value === option.value);
  return isOffered ? option.value : null;
};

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
      value={keyOf(value, options)}
      defaultValue={keyOf(defaultValue, options)}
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
