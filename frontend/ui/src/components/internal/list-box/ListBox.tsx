import { ListBox as AriaListBox, ListBoxItem } from "react-aria-components";
import { Icon } from "../../../primitives/icon/Icon";
import { OverflowText } from "../../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./ListBox.css";
import type { ListBoxProps } from "./ListBox.props";

/** The list a select or a multiselect opens. The field around it holds the choices; this only shows them. */
export const ListBox = ({ isTruncated, options, isMultiple = false }: ListBoxProps) => (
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

        <OverflowText isTruncated={isTruncated}>
          {option.label}
        </OverflowText>

        {!isMultiple &&
          <span className={styles.tick}>
            <Icon name="check" />
          </span>
        }
      </ListBoxItem>
    )}
  </AriaListBox>
);
