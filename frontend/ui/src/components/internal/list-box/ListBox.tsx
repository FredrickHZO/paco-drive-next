import { ListBox as AriaListBox, ListBoxItem } from "react-aria-components";
import { IconNameEnum } from "../../../primitives/icon/Icon.enums";
import { Icon } from "../../../primitives/icon/Icon";
import * as styles from "./ListBox.css";
import type { ListBoxProps } from "./ListBox.props";

// The list a select or a multiselect opens. The field around it holds the choices; this only shows them.
export const ListBox = ({ options, isMultiple = false }: ListBoxProps) => (
  <AriaListBox className={styles.root}>
    {options.map((option) =>
      <ListBoxItem
        key={option.value}
        id={option.value}
        textValue={option.label}
        isDisabled={option.isDisabled}
        className={styles.item({ isMultiple })}
      >
        {isMultiple &&
          <span className={styles.checkbox} />
        }

        {option.label}

        {!isMultiple &&
          <span className={styles.tick}>
            <Icon name={IconNameEnum.Check} />
          </span>
        }
      </ListBoxItem>
    )}
  </AriaListBox>
);
