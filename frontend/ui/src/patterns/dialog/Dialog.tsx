import type { FormEvent } from "react";
import { Dialog as AriaDialog, Modal, ModalOverlay } from "react-aria-components";
import { ActionPendingContext, ButtonSizeContext, DEFAULT_BUTTON_SIZE } from "../../components/button/Button.context";
import { SurfaceContext } from "../../foundations/surface.context";
import { DialogStateContext } from "./Dialog.context";
import * as styles from "./Dialog.css";
import type { DialogProps } from "./Dialog.props";
import { DialogActions } from "./DialogActions";
import { DialogBody } from "./DialogBody";
import { DialogHeader } from "./DialogHeader";

/**
 * A decision that needs attention, over a scrim. Esc, the × and a click on the scrim close it without changes, unless
 * isDismissable is off or the dialog is pending. The caller puts autoFocus on the first field, or in a danger dialog on
 * the secondary button. While the main button waits, the caller sets the dialog pending too: its other buttons wait,
 * disabled. A form's state held by a component outside the dialog outlives a close: give that component a `key` to
 * start fresh.
 */
export const Dialog = ({
  isOpen,
  onClose,
  size = "md",
  isDismissable = true,
  isPending = false,
  onSubmit,
  children,
  ref,
  ...data
}: DialogProps) => {
  const canDismiss = isDismissable && !isPending;

  // React Aria reports every change; the dialog only ever asks to close.
  const changeOpen = (isNowOpen: boolean) => {
    if (isNowOpen) {
      return;
    }
    onClose();
  };

  // No page reload, no second request while the first runs, and no submit of a form around the dialog: React events
  // cross the portal.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isPending) {
      return;
    }
    onSubmit?.(event);
  };

  const content = onSubmit === undefined ? children : (
    <form
      onSubmit={submit}
      className={styles.form}
    >
      {children}
    </form>
  );

  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={changeOpen}
      isDismissable={canDismiss}
      isKeyboardDismissDisabled={!canDismiss}
      className={styles.overlay}
    >
      <Modal className={styles.root({ size })}>
        <SurfaceContext value="light">
          <AriaDialog
            {...data}
            ref={ref}
            className={styles.dialog}
          >
            <DialogStateContext value={{ isDismissable: canDismiss }}>
              <ActionPendingContext value={isPending}>
                {/* Opened from a table's row, its buttons still take their own size. */}
                <ButtonSizeContext value={DEFAULT_BUTTON_SIZE}>
                  {content}
                </ButtonSizeContext>
              </ActionPendingContext>
            </DialogStateContext>
          </AriaDialog>
        </SurfaceContext>
      </Modal>
    </ModalOverlay>
  );
};

Dialog.Header = DialogHeader;
Dialog.Body = DialogBody;
Dialog.Actions = DialogActions;
