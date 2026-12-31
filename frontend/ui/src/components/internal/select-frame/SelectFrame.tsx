import type { Key } from "react-aria-components";
import { Button, Popover, SelectValue } from "react-aria-components";
import { IconNameEnum } from "../../../primitives/icon/Icon.enums";
import { Icon } from "../../../primitives/icon/Icon";
import { FieldFrame } from "../field-frame/FieldFrame";
import { ListBox } from "../list-box/ListBox";
import * as styles from "./SelectFrame.css";
import type { SelectFrameProps } from "./SelectFrame.props";

// React Aria holds one key, none, or a list; the options' values are strings.
const valuesOf = (value: Key | null | readonly Key[]) => {
  if (value === null) {
    return [];
  }
  if (Array.isArray(value)) {
    return value.map((key) => String(key));
  }
  return [String(value)];
};

// What a select and a multiselect share, inside React Aria's Select: the field frame with a button over the whole
// box, the chevron after the warning, and the flat list under the field.
export const SelectFrame = ({
  label,
  marking,
  markingText,
  helpText,
  isInvalid,
  errors,
  isDisabled,
  options,
  isMultiple,
  renderValue,
}: SelectFrameProps) => {
  // React Aria would repeat the whole list item here; the box shows what renderValue makes of the chosen values. Its
  // function children are the one way to reach them. The fragment keeps React Aria's own "Select an item" out when
  // there is nothing to show.
  const trigger = (
    <Button className={styles.trigger}>
      <SelectValue className={styles.value}>
        {({ state }) => <>{renderValue(valuesOf(state.value))}</>}
      </SelectValue>
    </Button>
  );

  const chevron = (
    <span className={styles.chevron}>
      <Icon name={IconNameEnum.ChevronDown} />
    </span>
  );

  return (
    <>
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
        <ListBox
          options={options}
          isMultiple={isMultiple}
        />
      </Popover>
    </>
  );
};
