import { Dialog as AriaDialog, Modal, ModalOverlay } from "react-aria-components";
import { DialogSizeEnum } from "./Dialog.enums";
import * as styles from "./Dialog.css";
import type { DialogProps } from "./Dialog.props";
import { DialogActions } from "./DialogActions";
import { DialogBody } from "./DialogBody";
import { DialogHeader } from "./DialogHeader";

// A decision that needs attention, over a scrim. Esc, the × and a click on the scrim close it without changes. The
// caller puts autoFocus on the first field, or in a danger dialog on the secondary button. While the main button
// waits (isPending, which already blocks it and keeps the focus), the caller disables only the secondary one. A
// form's state held by a component outside the dialog outlives a close: give that component a `key` to start fresh.
export const Dialog = ({ isOpen, onClose, size = DialogSizeEnum.Md, children }: DialogProps) => {
  // React Aria reports every change; the dialog only ever asks to close.
  const changeOpen = (isNowOpen: boolean) => {
    if (isNowOpen) {
      return;
    }
    onClose();
  };

  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={changeOpen}
      isDismissable
      className={styles.overlay}
    >
      <Modal className={styles.root({ size })}>
        <AriaDialog className={styles.dialog}>
          {children}
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
};

Dialog.Header = DialogHeader;
Dialog.Body = DialogBody;
Dialog.Actions = DialogActions;
