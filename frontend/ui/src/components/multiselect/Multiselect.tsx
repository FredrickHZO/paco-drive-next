import type { Key } from "react-aria-components";
import { Select as AriaSelect } from "react-aria-components";
import { choiceKeys, isInError } from "../../foundations/props";
import { SelectFrame } from "../internal/select-frame/SelectFrame";
import { SelectionTags } from "../internal/selection-tags/SelectionTags";
import type { SelectOption } from "../select/Select.props";
import type { MultiselectProps } from "./Multiselect.props";

const DEFAULT_CHIP_LIMIT = 2;

/** Several choices from a list that stays open while the person ticks. */
export const Multiselect = <T extends SelectOption>({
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
  autoFocus,
  placeholder,
  display = "chips",
  chipLimit = DEFAULT_CHIP_LIMIT,
  ref,
  ...data
}: MultiselectProps<T>) => {
  // The caller's own objects for the keys React Aria hands back, in the list's order.
  const changeValues = (keys: Key[]) => {
    const chosen = options.filter((option) => keys.includes(option.value));
    onChange?.(chosen);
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
      value={choiceKeys(value, options)}
      defaultValue={choiceKeys(defaultValue, options)}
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
        isTruncated={isTruncated}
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
        triggerRef={ref}
        triggerData={data}
      />
    </AriaSelect>
  );
};
