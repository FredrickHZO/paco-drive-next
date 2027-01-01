import type { Ref } from "react";
import type { QueuedToast } from "react-aria-components";
import type { ActionLink } from "../../components/internal/action-links/ActionLinks.props";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";
import type { NotificationKind } from "../notification/Notification.props";

/** The same four statuses as a notification: the bar on the left, or none for information. */
export type ToastKind = NotificationKind;

/** What a toast says. It says what happened in one sentence and lists only what needs attention. */
export interface ToastContent {
  kind: ToastKind;
  title: LabelText;
  /** Wrap or cut, as Truncation says. Wrapping by default, for the title, the description and the list's items. */
  isTruncated?: Truncation;
  /** The gray line under the title, which explains it or introduces the list. */
  description?: LabelText;
  /** Only the items that need attention, one per line. */
  list?: LabelText[];
  /** A running job's progress, from 0 to 100: the bar under the title. */
  progress?: number;
  /** A short value at the title's right, such as "34%". */
  progressText?: LabelText;
  /** Links after the text. */
  actions?: ActionLink[];
  /**
   * Seconds before the toast leaves by itself, a positive number; null keeps it until it is closed. By default
   * errors and warnings stay and the others leave after 8 seconds. Hovering or focusing the toasts pauses the time.
   */
  duration?: number | null;
}

/** What an update may change: everything the toast shows; its kind and its duration stay. */
export type ToastChanges = Partial<Omit<ToastContent, "kind" | "duration">>;

/** The app's toasts: it makes one with createToastQueue and hands it to the one ToastRegion. */
export interface ToastQueue {
  /** Shows a toast and returns its id. */
  show: (content: ToastContent) => string;
  /** Changes a shown toast, such as its progress; a toast already closed is left alone. */
  update: (id: string, changes: ToastChanges) => void;
  /** Closes a toast at once, as its × does. */
  close: (id: string) => void;
}

/** Where the toasts of one queue show: mounted once, near the root of the app; they open above the whole page. */
export interface ToastRegionProps extends DataAttributes {
  /** The app's queue, from createToastQueue. */
  queue: ToastQueue;
  /** The ×'s tooltip and name. */
  closeLabel: string;
  /** The line that unfolds the toasts past the ones shown, such as `+${count} more`. */
  moreLabel: (count: number) => string;
  /** How many toasts show before the older ones fold. 3 by default. */
  visibleCount?: number;
  /** The region at the bottom right; the data-* attributes go there too. */
  ref?: Ref<HTMLDivElement>;
}

/** @internal The props of Toast, a part of the ToastRegion only. */
export interface ToastProps {
  /** React Aria's toast, with its key and its timer. */
  toast: QueuedToast<ToastContent>;
  /** The toast's latest content, updates included. */
  content: ToastContent;
  /** Past the ones shown, until the person unfolds them. */
  isFolded: boolean;
  /** The ×'s tooltip and name, from the region. */
  closeLabel: string;
  /** The ×: closes this toast in the queue. */
  onClose: () => void;
}
