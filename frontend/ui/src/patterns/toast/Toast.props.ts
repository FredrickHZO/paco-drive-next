import type { QueuedToast } from "react-aria-components";
import type { ToastContent } from "./ToastRegion.props";

export interface ToastProps {
  /** React Aria's toast, with its key and its timer. */
  toast: QueuedToast<ToastContent>;
  /** The toast's latest content, updates included. */
  content: ToastContent;
  /** Past the three shown, until the person unfolds them. */
  isFolded: boolean;
  /** The ×'s tooltip and name, from the region. */
  closeLabel: string;
  /** The ×: closes this toast in the queue. */
  onClose: () => void;
}
