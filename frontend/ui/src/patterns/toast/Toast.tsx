import { assignInlineVars } from "@vanilla-extract/dynamic";
import { UNSTABLE_Toast as AriaToast, UNSTABLE_ToastContent as AriaToastContent } from "react-aria-components";
import { ActionLinks } from "../../components/internal/action-links/ActionLinks";
import { CloseButton } from "../../components/internal/close-button/CloseButton";
import * as styles from "./Toast.css";
import type { ToastProps } from "./Toast.props";

/** One toast of the region: its parts in order, the × beside the title. */
export const Toast = ({ toast, content, isFolded, closeLabel, onClose }: ToastProps) => (
  <AriaToast
    toast={toast}
    className={styles.root({ kind: content.kind, isFolded })}
  >
    <AriaToastContent className={styles.content}>
      <div className={styles.heading}>
        <span className={styles.title}>
          {content.title}
        </span>

        {content.progressText !== undefined &&
          <span className={styles.progressText}>
            {content.progressText}
          </span>
        }
      </div>

      {content.progress !== undefined &&
        <div className={styles.track}>
          <div
            className={styles.fill}
            style={assignInlineVars({
              [styles.progressVar]: `${content.progress}%`,
            })}
          />
        </div>
      }

      {content.description !== undefined &&
        <span className={styles.description}>
          {content.description}
        </span>
      }

      {content.list !== undefined &&
        <ul className={styles.list}>
          {content.list.map((item, index) =>
            // biome-ignore lint/suspicious/noArrayIndexKey: two items may read the same, and they never reorder.
            <li key={index}>
              {item}
            </li>
          )}
        </ul>
      }

      {content.actions !== undefined &&
        <ActionLinks
          actions={content.actions}
          surface="dark"
        />
      }
    </AriaToastContent>

    <CloseButton
      label={closeLabel}
      surface="dark"
      onPress={onClose}
    />
  </AriaToast>
);
