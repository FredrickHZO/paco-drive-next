import type { ReactNode } from "react";
import type { DialogSizeEnum } from "./Dialog.enums";

export type DialogProps = {
  isOpen: boolean;
  // Esc, the × and a click on the scrim.
  onClose: () => void;
  size?: DialogSizeEnum;
  // Dialog.Header, Dialog.Body and Dialog.Actions, in this order; a form may wrap the body and the actions.
  children: ReactNode;
};
