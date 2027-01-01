import { useEffect, useEffectEvent } from "react";
import { Button } from "../../components/button/Button";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./SaveBar.css";
import type { SaveBarProps } from "./SaveBar.props";

// How long "saved" stays before the bar may go.
const SAVED_MS = 2500;

/**
 * The bar of a page that saves on request, the last thing in the frame's content and held at the bottom of the
 * screen: what stands on the left, Discard and Save side by side on the right. The app shows it while there are
 * changes and hides it after a save. It belongs in AppFrame.Content, whose bottom room it sits over.
 */
export const SaveBar = ({
  status,
  message,
  discardLabel,
  saveLabel,
  onDiscard,
  onSave,
  onSavedDone,
  isTruncated = false,
  ref,
  ...data
}: SaveBarProps) => {
  const isSaving = status === "saving";
  const isSaved = status === "saved";
  const reportSavedDone = useEffectEvent(() => onSavedDone());

  useEffect(() => {
    if (!isSaved) {
      return;
    }
    const timer = window.setTimeout(reportSavedDone, SAVED_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isSaved]);

  return (
    <div
      {...data}
      ref={ref}
      className={styles.root({ status })}
    >
      <span className={styles.message}>
        {isSaved &&
          <span className={styles.check}>
            <Icon name="check" />
          </span>
        }

        <OverflowText isTruncated={isTruncated}>
          {message}
        </OverflowText>
      </span>

      <div className={styles.actions}>
        <Button
          kind="ghost"
          isDisabled={isSaving || isSaved}
          onPress={onDiscard}
        >
          {discardLabel}
        </Button>

        <Button
          isPending={isSaving}
          isDisabled={isSaved}
          onPress={onSave}
        >
          {saveLabel}
        </Button>
      </div>
    </div>
  );
};
