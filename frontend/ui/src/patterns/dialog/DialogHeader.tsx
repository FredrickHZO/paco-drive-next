import { useContext } from "react";
import { OverlayTriggerStateContext } from "react-aria-components";
import { Button } from "../../components/button/Button";
import { Heading } from "../../primitives/heading/Heading";
import { DialogStateContext } from "./Dialog.context";
import * as styles from "./DialogHeader.css";
import type { DialogHeaderProps } from "./DialogHeader.props";

/**
 * The context and the title, and the × that closes the dialog it sits in; the × is off while the dialog may not be
 * dismissed.
 */
export const DialogHeader = ({ title, context, closeLabel, ref, ...data }: DialogHeaderProps) => {
  // React Aria's modal shares its open state; closing it calls the dialog's onClose.
  const state = useContext(OverlayTriggerStateContext);
  const { isDismissable } = useContext(DialogStateContext);

  if (state === null) {
    throw new Error("Dialog.Header must sit inside a Dialog");
  }

  const close = () => {
    state.close();
  };

  return (
    <div
      {...data}
      ref={ref}
      className={styles.root}
    >
      <div className={styles.titles}>
        {context !== undefined &&
          <span className={styles.context}>
            {context}
          </span>
        }

        <Heading level={2}>
          {title}
        </Heading>
      </div>

      <Button
        kind="ghost"
        size="lg"
        icon="close"
        label={closeLabel}
        isDisabled={!isDismissable}
        onPress={close}
      />
    </div>
  );
};
