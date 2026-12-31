import { Dialog as AriaDialog, Modal, ModalOverlay } from "react-aria-components";
import { DialogSizeEnum } from "./Dialog.enums";
import * as styles from "./Dialog.css";
import type { DialogProps } from "./Dialog.props";
import { DialogActions } from "./DialogActions";
import { DialogBody } from "./DialogBody";
import { DialogHeader } from "./DialogHeader";

// A decision that needs attention, over a scrim. Esc, the × and a click on the scrim close it without changes. The
// caller puts autoFocus on the first field, or in a danger dialog on the secondary button; while the main button
// waits, the caller disables it and the secondary one.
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
