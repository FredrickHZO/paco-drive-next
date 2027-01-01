import { ActionLinks } from "../../components/internal/action-links/ActionLinks";
import { CloseButton } from "../../components/internal/close-button/CloseButton";
import { Icon } from "../../primitives/icon/Icon";
import type { IconName } from "../../primitives/icon/Icon.props";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./Notification.css";
import type { NotificationKind, NotificationProps } from "./Notification.props";

const ICONS: Record<NotificationKind, IconName> = {
  error: "warning",
  warning: "warning",
  success: "check",
  info: "info",
};

/** A message in the page, full width of its area: the icon, the title and the text, the links, and an optional ×. */
export const Notification = ({
  kind,
  title,
  children,
  actions,
  onClose,
  closeLabel,
  isTruncated = false,
  ref,
  ...data
}: NotificationProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root({ kind })}
  >
    <span className={styles.icon({ kind })}>
      <Icon
        name={ICONS[kind]}
        size="md"
      />
    </span>

    <div className={styles.text}>
      <OverflowText
        isTruncated={isTruncated}
        after={actions === undefined ? undefined :
          <span className={styles.actions}>
            <ActionLinks
              actions={actions}
              surface="light"
            />
          </span>
        }
      >
        <span className={styles.title}>
          {title}
        </span>

        {children !== undefined &&
          <>
            {" "}
            {children}
          </>
        }
      </OverflowText>
    </div>

    {onClose !== undefined &&
      <CloseButton
        label={closeLabel}
        surface="light"
        onPress={onClose}
      />
    }
  </div>
);
