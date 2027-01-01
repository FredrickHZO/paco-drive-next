import { useContext } from "react";
import { Button as AriaButton } from "react-aria-components";
import { useSurface } from "../../foundations/surface.context";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import { Tooltip } from "../../primitives/internal/tooltip/Tooltip";
import { Spinner } from "../../primitives/spinner/Spinner";
import { ActionPendingContext, ButtonSizeContext } from "./Button.context";
import * as styles from "./Button.css";
import type { ButtonProps } from "./Button.props";

/** The ref and the data-* attributes reach the button itself, inside the tooltip of an icon-only one. */
export const Button = ({
  kind = "primary",
  size,
  surface,
  isTruncated = false,
  icon,
  label,
  children,
  ...props
}: ButtonProps) => {
  const iconOnly = label !== undefined;
  const isActionPending = useContext(ActionPendingContext);
  const placeSize = useContext(ButtonSizeContext);
  const shownSize = size ?? placeSize;
  const shownSurface = useSurface(surface);
  // Left unset unless the pending action decides, so a React Aria parent can still disable the button.
  const isDisabled = isActionPending && !props.isPending ? true : props.isDisabled;

  const button = (
    <AriaButton
      {...props}
      isDisabled={isDisabled}
      aria-label={label}
      className={styles.root({ kind, size: shownSize, surface: shownSurface, iconOnly })}
    >
      <OverflowText isTruncated={isTruncated}>
        {children}
      </OverflowText>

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
      isDisabled={isDisabled}
    >
      {button}
    </Tooltip>
  );
};
