import { UNSTABLE_ToastQueue as AriaToastQueue } from "react-aria-components";
import type { ToastChanges, ToastContent, ToastKind, ToastQueue } from "./ToastRegion.props";

const DEFAULT_SECONDS = 8;
const MS_PER_SECOND = 1000;

/** Errors and warnings stay until closed; the others leave by themselves. */
const STAYS_BY_DEFAULT: Record<ToastKind, boolean> = {
  error: true,
  warning: true,
  success: false,
  info: false,
};

/**
 * What the region reads behind a queue: React Aria's queue, which holds the toasts and their timers, and the latest
 * content of each, since React Aria cannot change a toast once shown.
 */
export interface ToastStore {
  aria: AriaToastQueue<ToastContent>;
  contents: Map<string, ToastContent>;
  /** The toasts React Aria shows, and when they change. */
  subscribeToToasts: (listener: () => void) => () => void;
  visibleToasts: () => AriaToastQueue<ToastContent>["visibleToasts"];
  /** The updates, counted. */
  subscribe: (listener: () => void) => () => void;
  version: () => number;
}

const stores = new WeakMap<ToastQueue, ToastStore>();

const timeoutOf = (content: ToastContent) => {
  const staysByDefault = STAYS_BY_DEFAULT[content.kind] ? null : DEFAULT_SECONDS;
  const seconds = content.duration === undefined ? staysByDefault : content.duration;
  if (seconds === null) {
    return undefined;
  }
  return seconds * MS_PER_SECOND;
};

/** A queue of toasts, made once, outside any component, and handed to the ToastRegion that shows them. */
export const createToastQueue = (): ToastQueue => {
  const aria = new AriaToastQueue<ToastContent>();
  const contents = new Map<string, ToastContent>();
  const listeners = new Set<() => void>();
  let changes = 0;

  const notify = () => {
    changes += 1;
    for (const listener of listeners) {
      listener();
    }
  };

  const show = (content: ToastContent) => {
    const forget = () => {
      contents.delete(id);
      notify();
    };
    const id = aria.add(content, { timeout: timeoutOf(content), onClose: forget });
    contents.set(id, content);
    return id;
  };

  const update = (id: string, toastChanges: ToastChanges) => {
    const current = contents.get(id);
    if (current === undefined) {
      return;
    }
    contents.set(id, { ...current, ...toastChanges });
    notify();
  };

  const close = (id: string) => {
    aria.close(id);
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  const subscribeToToasts = (listener: () => void) => aria.subscribe(listener);
  const visibleToasts = () => aria.visibleToasts;

  const queue = { show, update, close };
  stores.set(queue, { aria, contents, subscribeToToasts, visibleToasts, subscribe, version: () => changes });
  return queue;
};

/** The store behind a queue made by createToastQueue. */
export const storeOf = (queue: ToastQueue) => {
  const store = stores.get(queue);
  if (store === undefined) {
    throw new Error("ToastRegion needs a queue made by createToastQueue");
  }
  return store;
};
