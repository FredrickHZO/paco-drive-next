import type { ReactNode, Ref } from "react";
import type { ActionLink } from "../../components/internal/action-links/ActionLinks.props";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

/** The status a message carries: its bar, its tint and its icon. */
export type NotificationKind = "error" | "warning" | "success" | "info";

interface CommonNotificationProps extends DataAttributes {
  /** Required: a message without a status reads as any of them. */
  kind: NotificationKind;
  /** What happened, in a few words; the text follows it on the same line. */
  title: LabelText;
  /**
   * Wrap or cut, as Truncation says. Wrapping by default, for the title and the text together; the links stay after them.
   */
  isTruncated?: Truncation;
  /** The rest of the message, running text on the title's line; a block inside it starts a line of its own. */
  children?: ReactNode;
  /** Links right after the text. */
  actions?: ActionLink[];
  ref?: Ref<HTMLDivElement>;
}

/** A notification the person may close: the × calls onClose, and its tooltip reads closeLabel. */
interface ClosableNotificationProps extends CommonNotificationProps {
  /** Given, the notification has a ×; the app hides it. */
  onClose: () => void;
  /** The ×'s tooltip and name, required with onClose. */
  closeLabel: string;
}

/** A notification that stays while its state lasts, such as a service that cannot be reached: no ×. */
interface LastingNotificationProps extends CommonNotificationProps {
  onClose?: never;
  closeLabel?: never;
}

export type NotificationProps = ClosableNotificationProps | LastingNotificationProps;
