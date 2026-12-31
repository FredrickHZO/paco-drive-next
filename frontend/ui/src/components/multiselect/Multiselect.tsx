import type { Key } from "react-aria-components";
import { Select as AriaSelect } from "react-aria-components";
import { SelectFrame } from "../internal/select-frame/SelectFrame";
import { SelectionTags } from "../internal/selection-tags/SelectionTags";
import type { MultiselectProps } from "./Multiselect.props";

const DEFAULT_CHIP_LIMIT = 2;

// Several choices from a list that stays open while the person ticks.
export const Multiselect = ({
  label,
  value,
  defaultValue,
  onChange,
  placeholder,
  display = "chips",
  chipLimit = DEFAULT_CHIP_LIMIT,
  helpText,
  isInvalid = false,
  errors,
  marking = "none",
  markingText,
  options,
  ...props
}: MultiselectProps) => {
  const isDisabled = props.isDisabled ?? false;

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
      {...props}
      selectionMode="multiple"
      value={value}
      defaultValue={defaultValue}
      onChange={changeValues}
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
        isMultiple
        renderValue={renderValue}
      />
    </AriaSelect>
  );
};
