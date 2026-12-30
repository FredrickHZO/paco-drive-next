import type { Key } from "react-aria-components";
import { Select as AriaSelect, Button, Popover, SelectValue } from "react-aria-components";
import { IconNameEnum } from "../../primitives/icon/Icon.enums";
import { Icon } from "../../primitives/icon/Icon";
import { FieldFrame } from "../internal/field-frame/FieldFrame";
import { ListBox } from "../internal/list-box/ListBox";
import * as styles from "./Select.css";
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

  // React Aria would repeat the whole list item here, tick included; only its text belongs in the box. Its function
  // children are the one way to reach that text.
  const trigger = (
    <Button className={styles.trigger}>
      <SelectValue className={styles.value}>
        {({ isPlaceholder, selectedText }) => (isPlaceholder ? placeholder : selectedText)}
      </SelectValue>
    </Button>
  );

  const chevron = (
    <span className={styles.chevron}>
      <Icon name={IconNameEnum.ChevronDown} />
    </span>
  );

  return (
    <AriaSelect
      {...props}
      value={value}
      defaultValue={defaultValue}
      onChange={changeValue}
      isInvalid={isInvalid}
      validationBehavior="aria"
    >
      <FieldFrame
        label={label}
        marking={marking}
        markingText={markingText}
        helpText={helpText}
        isInvalid={isInvalid}
        errors={errors}
        isDisabled={isDisabled}
        control={trigger}
        trailing={chevron}
      />

      <Popover
        className={styles.popover}
        placement="bottom start"
        offset={0}
      >
        <ListBox options={options} />
      </Popover>
    </AriaSelect>
  );
};
