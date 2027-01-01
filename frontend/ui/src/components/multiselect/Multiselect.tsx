import type { Key } from "react-aria-components";
import { Select as AriaSelect } from "react-aria-components";
import { isInError } from "../../foundations/props";
import { SelectFrame } from "../internal/select-frame/SelectFrame";
import { SelectionTags } from "../internal/selection-tags/SelectionTags";
import type { MultiselectProps } from "./Multiselect.props";

const DEFAULT_CHIP_LIMIT = 2;

// Several choices from a list that stays open while the person ticks.
export const Multiselect = ({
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
  display = "chips",
  chipLimit = DEFAULT_CHIP_LIMIT,
  options,
}: MultiselectProps) => {
  // React Aria's keys can be numbers; the options' values are strings.
  const changeValues = (keys: Key[]) => {
    const values = keys.map((key) => String(key));
    onChange?.(values);
  };

  // The chosen options, in the list's order.
  const renderValue = (values: string[]) => {
    const chosen = options.filter((option) => values.includes(option.value));

    return (
      <SelectionTags
        chosen={chosen}
        display={display}
        chipLimit={chipLimit}
        placeholder={placeholder}
      />
    );
  };

  return (
    <AriaSelect
      selectionMode="multiple"
      name={name}
      value={value}
      defaultValue={defaultValue}
      onChange={changeValues}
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
        isMultiple
        renderValue={renderValue}
      />
    </AriaSelect>
  );
};
