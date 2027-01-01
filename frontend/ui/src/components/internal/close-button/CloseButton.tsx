import { Button as AriaButton } from "react-aria-components";
import { Icon } from "../../../primitives/icon/Icon";
import { Tooltip } from "../../../primitives/internal/tooltip/Tooltip";
import * as styles from "./CloseButton.css";
import type { CloseButtonProps } from "./CloseButton.props";

/**
 * The × of a toast or a notification: 20px, as tall as their first line, so it sits beside the title. The library's
 * Button is 32px at the least and 48px on phones, which is right for a dialog's × but would push these lines apart.
 */
export const CloseButton = ({ label, surface, onPress }: CloseButtonProps) => (
  <Tooltip label={label}>
    <AriaButton
      aria-label={label}
      onPress={onPress}
      className={styles.root({ surface })}
    >
      <Icon name="close" />
    </AriaButton>
  </Tooltip>
);
