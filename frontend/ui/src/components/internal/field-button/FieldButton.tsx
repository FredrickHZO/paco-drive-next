import { Button as AriaButton } from "react-aria-components";
import { Icon } from "../../../primitives/icon/Icon";
import * as styles from "./FieldButton.css";
import type { FieldButtonProps } from "./FieldButton.props";

/** Pressing it leaves the focus in the field, so the person keeps typing where they were. */
export const FieldButton = ({ icon, ...props }: FieldButtonProps) => (
  <AriaButton
    {...props}
    className={styles.root}
    preventFocusOnPress
  >
    <Icon name={icon} />
  </AriaButton>
);
