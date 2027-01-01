import type { Key } from "react-aria-components";
import { ListBox as AriaListBox, Button, ListBoxItem, Popover, SelectValue } from "react-aria-components";
import { Icon } from "../../../primitives/icon/Icon";
import { OverflowText } from "../../../primitives/internal/overflow-text/OverflowText";
import { FieldFrame } from "../field-frame/FieldFrame";
import * as styles from "./SelectFrame.css";
import type { ListBoxProps, SelectFrameProps } from "./SelectFrame.props";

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

/** The list a select or a multiselect opens. The field around it holds the choices; this only shows them. */
const ListBox = ({ isTruncated, options, isMultiple = false }: ListBoxProps) => (
  <AriaListBox className={styles.listBox}>
    {options.map((option) =>
      <ListBoxItem
        key={option.value}
        id={option.value}
        textValue={option.label}
        isDisabled={option.isDisabled}
        className={styles.listBoxItem({ isMultiple })}
      >
        {isMultiple &&
          <span className={styles.listBoxCheckbox} />
        }

        <OverflowText isTruncated={isTruncated}>
          {option.label}
        </OverflowText>

        {!isMultiple &&
          <span className={styles.listBoxTick}>
            <Icon name="check" />
          </span>
        }
      </ListBoxItem>
    )}
  </AriaListBox>
);

/**
 * What a select and a multiselect share, inside React Aria's Select: the field frame with a button over the whole
 * box, the chevron after the warning, and the flat list under the field.
 */
export const SelectFrame = ({
  label,
  isTruncated,
  isRequired,
  hasAsterisk,
  optionalText,
  helpText,
  errors,
  isDisabled,
  options,
  isMultiple,
  renderValue,
  triggerRef,
  triggerData,
}: SelectFrameProps) => {
  // React Aria would repeat the whole list item here; the box shows what renderValue makes of the chosen values. Its
  // function children are the one way to reach them. The fragment keeps React Aria's own "Select an item" out when
  // there is nothing to show.
  const trigger = (
    <Button
      {...triggerData}
      ref={triggerRef}
      className={styles.trigger}
    >
      <SelectValue className={styles.value}>
        {({ state }) => <>{renderValue(valuesOf(state.value))}</>}
      </SelectValue>
    </Button>
  );

  const chevron = (
    <span className={styles.chevron}>
      <Icon name="chevron-down" />
    </span>
  );

  return (
    <>
      <FieldFrame
        isTruncated={isTruncated}
        label={label}
        isRequired={isRequired}
        hasAsterisk={hasAsterisk}
        optionalText={optionalText}
        helpText={helpText}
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
          isTruncated={isTruncated}
          options={options}
          isMultiple={isMultiple}
        />
      </Popover>
    </>
  );
};
