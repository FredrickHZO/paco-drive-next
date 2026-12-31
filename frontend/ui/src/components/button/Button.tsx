import { Button as AriaButton } from "react-aria-components";
import { Tooltip } from "../internal/tooltip/Tooltip";
import { Icon } from "../../primitives/icon/Icon";
import { Spinner } from "../../primitives/spinner/Spinner";
import * as styles from "./Button.css";
import type { ButtonProps } from "./Button.props";

// The ref and the data-* attributes reach the button itself, inside the tooltip of an icon-only one.
export const Button = ({ kind = "primary", size = "lg", icon, label, children, ...props }: ButtonProps) => {
  const iconOnly = label !== undefined;

  const button = (
    <AriaButton
      {...props}
      aria-label={label}
      className={styles.root({ kind, size, iconOnly })}
    >
      {children}

      {props.isPending &&
        <span className={styles.icon({ iconOnly })}>
          <Spinner />
        </span>
      }

      {!props.isPending && icon !== undefined &&
        <span className={styles.icon({ iconOnly })}>
          <Icon name={icon} />
        </span>
      }
    </AriaButton>
  );

  if (!iconOnly) {
    return button;
  }

  return (
    <Tooltip
      label={label}
      isDisabled={props.isDisabled}
    >
      {button}
    </Tooltip>
  );
};
