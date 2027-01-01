import { useState, useSyncExternalStore } from "react";
import {
  Button as AriaButton,
  UNSTABLE_ToastList as AriaToastList,
  UNSTABLE_ToastRegion as AriaToastRegion,
} from "react-aria-components";
import { Toast } from "./Toast";
import { storeOf } from "./Toast.state";
import * as styles from "./ToastRegion.css";
import type { ToastContent, ToastRegionProps } from "./ToastRegion.props";

const SHOWN = 3;

/**
 * The app's toasts at the bottom right, shown once: up to three, the newest nearest the corner; past three the oldest
 * fold into one line that unfolds them, until a new toast comes.
 */
export const ToastRegion = ({ queue, closeLabel, moreLabel, ref, ...data }: ToastRegionProps) => {
  const store = storeOf(queue);
  const toasts = useSyncExternalStore(store.subscribeToToasts, store.visibleToasts);
  // Only to draw an update: the contents live in the store.
  useSyncExternalStore(store.subscribe, store.version);
  // The toasts there when the person unfolded them: closing one keeps them unfolded, a new one folds them again.
  const [unfolded, setUnfolded] = useState<Set<string> | null>(null);

  const isUnfolded = unfolded !== null && toasts.every((toast) => unfolded.has(toast.key));
  const folded = isUnfolded ? [] : toasts.slice(SHOWN);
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
