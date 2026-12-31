import { useContext } from "react";
import { OverlayTriggerStateContext } from "react-aria-components";
import { Button } from "../../components/button/Button";
import { ButtonKindEnum, ButtonSizeEnum } from "../../components/button/Button.enums";
import { Heading } from "../../primitives/heading/Heading";
import { HeadingLevelEnum } from "../../primitives/heading/Heading.enums";
import { IconNameEnum } from "../../primitives/icon/Icon.enums";
import * as styles from "./DialogHeader.css";
import type { DialogHeaderProps } from "./DialogHeader.props";

// The context and the title, and the × that closes the dialog it sits in.
export const DialogHeader = ({ title, context, closeLabel }: DialogHeaderProps) => {
  // React Aria's modal shares its open state; closing it calls the dialog's onClose.
  const state = useContext(OverlayTriggerStateContext);

  if (state === null) {
    throw new Error("Dialog.Header must sit inside a Dialog");
  }

  const close = () => {
    state.close();
  };

  return (
    <div className={styles.root}>
      <div className={styles.titles}>
        {context !== undefined &&
          <span className={styles.context}>
            {context}
          </span>
        }

        <Heading level={HeadingLevelEnum.H2}>
          {title}
        </Heading>
      </div>

      <Button
        kind={ButtonKindEnum.Ghost}
        size={ButtonSizeEnum.Lg}
        icon={IconNameEnum.Close}
        label={closeLabel}
        onPress={close}
      />
    </div>
  );
};
