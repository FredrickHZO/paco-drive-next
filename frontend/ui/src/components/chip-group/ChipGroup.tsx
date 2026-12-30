import type { Key } from "react-aria-components";
import { Button, Tag, TagGroup, TagList } from "react-aria-components";
import { ColourEnum } from "../../foundations/colour.enums";
import { IconNameEnum } from "../../primitives/icon/Icon.enums";
import { Icon } from "../../primitives/icon/Icon";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import * as styles from "./ChipGroup.css";
import type { ChipGroupProps } from "./ChipGroup.props";

// The choices the person made, each removable with its × or, when focused, with Delete or Backspace. A chip has no
// "on": being there means chosen, and removing it is the way off.
export const ChipGroup = ({ label, chips, onRemove }: ChipGroupProps) => {
  // React Aria hands over a set of keys; the chips' values are strings.
  const removeChips = (keys: Set<Key>) => {
    const values = [...keys].map((key) => String(key));
    onRemove(values);
  };

  return (
    <TagGroup
      onRemove={removeChips}
      className={styles.root}
    >
      {label !== undefined &&
        <FieldLabel
          label={label}
          marking="none"
        />
      }

      <TagList className={styles.list}>
        {chips.map((chip) =>
          <Tag
            key={chip.value}
            id={chip.value}
            textValue={chip.label}
            isDisabled={chip.isDisabled}
            className={styles.chip({ colour: chip.colour ?? ColourEnum.Gray })}
          >
            <span className={styles.label}>
              {chip.label}
            </span>

            <Button
              slot="remove"
              className={styles.remove}
            >
              <Icon name={IconNameEnum.Close} />
            </Button>
          </Tag>
        )}
      </TagList>
    </TagGroup>
  );
};
