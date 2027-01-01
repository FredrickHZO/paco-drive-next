import { useState } from "react";
import type { Key } from "react-aria-components";
import { Button, Tag, TagGroup, TagList } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import * as styles from "./ChipGroup.css";
import type { ChipGroupOption, ChipGroupProps } from "./ChipGroup.props";

const NOTHING_CHOSEN: never[] = [];

/**
 * The choices the person made, each removable with its × or, when focused, with Delete or Backspace. A chip has no
 * "on": being there means chosen, and removing it is the way off. A field in its value: value, defaultValue and
 * onChange.
 */
export const ChipGroup = <T extends ChipGroupOption>({
  label,
  isTruncated = true,
  value,
  defaultValue = NOTHING_CHOSEN,
  onChange,
  ref,
  ...data
}: ChipGroupProps<T>) => {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const chips = value ?? ownValue;

  // React Aria hands over the keys of the chips to remove; the rest stay, in their order.
  const removeChips = (keys: Set<Key>) => {
    const left = chips.filter((chip) => !keys.has(chip.value));
    setOwnValue(left);
    onChange?.(left);
  };

  return (
    <TagGroup
      {...data}
      ref={ref}
      onRemove={removeChips}
      className={styles.root}
    >
      {label !== undefined &&
        <FieldLabel
          label={label}
          isTruncated={false}
        />
      }

      <TagList className={styles.list}>
        {chips.map((chip) =>
          <Tag
            key={chip.value}
            id={chip.value}
            textValue={chip.label}
            isDisabled={chip.isDisabled}
            className={styles.chip({ color: chip.color ?? "gray" })}
          >
            <span className={styles.label}>
              <OverflowText isTruncated={isTruncated}>
                {chip.label}
              </OverflowText>
            </span>

            <Button
              slot="remove"
              className={styles.remove}
            >
              <Icon name="close" />
            </Button>
          </Tag>
        )}
      </TagList>
    </TagGroup>
  );
};
