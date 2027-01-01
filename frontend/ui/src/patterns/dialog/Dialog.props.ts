import type { FormEvent, ReactNode, Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

/** S 480px for confirmations, M 600px for forms and pickers, L 800px for richer content; full width on phones. */
export type DialogSize = "sm" | "md" | "lg";

/** Opens above the whole page, the app's frame included, wherever it sits in the tree. */
export interface DialogProps extends DataAttributes {
  isOpen: boolean;
  /** Esc, the × and a click on the scrim. */
  onClose: () => void;
  /** "md" by default. */
  size?: DialogSize;
  /** Off turns Esc, the scrim and the × off together, for a dialog that must be answered. On by default. */
  isDismissable?: boolean;
  /**
   * While the dialog's action runs: it cannot be dismissed, ignores a second submit, such as Enter pressed twice in
   * its one field, and disables every button but the pending one. Off by default.
   */
  isPending?: boolean;
  /**
   * Given, the dialog is a form: Enter in a field submits it, and a submit button among the actions too. The dialog
   * keeps the page from reloading; the event still carries the form, for FormData or a form library.
   */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  /** Dialog.Header, Dialog.Body and Dialog.Actions, in this order. */
  children: ReactNode;
  /** The dialog itself; the data-* attributes go there too. */
  ref?: Ref<HTMLElement>;
}
