import { assignInlineVars } from "@vanilla-extract/dynamic";
import { useState, useSyncExternalStore } from "react";
import {
  Button as AriaButton,
  UNSTABLE_Toast as AriaToast,
  UNSTABLE_ToastContent as AriaToastContent,
  UNSTABLE_ToastList as AriaToastList,
  UNSTABLE_ToastRegion as AriaToastRegion,
} from "react-aria-components";
import { ActionLinks } from "../../components/internal/action-links/ActionLinks";
import { CloseButton } from "../../components/internal/close-button/CloseButton";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./ToastRegion.css";
import type { ToastContent, ToastProps, ToastRegionProps } from "./ToastRegion.props";
import { storeOf } from "./ToastRegion.state";

/** One toast of the region: its parts in order, the × beside the title. */
const Toast = ({ toast, content, isFolded, closeLabel, onClose }: ToastProps) => {
  const isTruncated = content.isTruncated ?? false;

  return (
    <AriaToast
      toast={toast}
      className={styles.toast({ kind: content.kind, isFolded })}
    >
      <AriaToastContent className={styles.toastContent}>
        <div className={styles.toastHeading}>
          <span className={styles.toastTitle}>
            <OverflowText isTruncated={isTruncated}>
              {content.title}
            </OverflowText>
          </span>

          {content.progressText !== undefined &&
            <span className={styles.toastProgressText}>
              {content.progressText}
            </span>
          }
        </div>

        {content.progress !== undefined &&
          <div className={styles.toastTrack}>
            <div
              className={styles.toastFill}
              style={assignInlineVars({
                [styles.toastProgressVar]: `${content.progress}%`,
              })}
            />
          </div>
        }

        {content.description !== undefined &&
          <span className={styles.toastDescription}>
            <OverflowText isTruncated={isTruncated}>
              {content.description}
            </OverflowText>
          </span>
        }

        {content.list !== undefined &&
          <ul className={styles.toastList}>
            {content.list.map((item, index) =>
              // biome-ignore lint/suspicious/noArrayIndexKey: two items may read the same, and they never reorder.
              <li key={index}>
                <OverflowText isTruncated={isTruncated}>
                  {item}
                </OverflowText>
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
};

/**
 * The toasts at the bottom right: a few shown, the newest nearest the corner; past them the oldest fold into one line
 * that unfolds them, until a new toast comes.
 */
export const ToastRegion = ({ queue, closeLabel, moreLabel, visibleCount = 3, ref, ...data }: ToastRegionProps) => {
  const store = storeOf(queue);
  const toasts = useSyncExternalStore(store.subscribeToToasts, store.visibleToasts);
  // Only to draw an update: the contents live in the store.
  useSyncExternalStore(store.subscribe, store.version);
  // The toasts there when the person unfolded them: closing one keeps them unfolded, a new one folds them again.
  const [unfolded, setUnfolded] = useState<Set<string> | null>(null);

  const isUnfolded = unfolded !== null && toasts.every((toast) => unfolded.has(toast.key));
  const folded = isUnfolded ? [] : toasts.slice(visibleCount);
  const foldedKeys = new Set(folded.map((toast) => toast.key));

  const unfold = () => {
    setUnfolded(new Set(toasts.map((toast) => toast.key)));
  };

  return (
    <AriaToastRegion
      {...data}
      ref={ref}
      queue={store.aria}
      className={styles.root}
    >
      <AriaToastList<ToastContent> className={styles.list}>
        {({ toast }) =>
          <Toast
            toast={toast}
            content={store.contents.get(toast.key) ?? toast.content}
            isFolded={foldedKeys.has(toast.key)}
            closeLabel={closeLabel}
            onClose={() => queue.close(toast.key)}
          />
        }
      </AriaToastList>

      {folded.length > 0 &&
        <AriaButton
          onPress={unfold}
          className={styles.more}
        >
          {moreLabel(folded.length)}
        </AriaButton>
      }
    </AriaToastRegion>
  );
};
