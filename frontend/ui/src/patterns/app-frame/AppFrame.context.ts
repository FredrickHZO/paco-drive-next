import { createContext } from "react";

/** The texts of the menu button, which the side column gives when it is there. */
export interface AppFrameSideLabels {
  openLabel: string;
  closeLabel: string;
}

/** What the frame tells its parts: whether the side column is open as a menu, on screens narrower than lg. */
export interface AppFrameState {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  /** Null until a side column is there: the header shows a menu button only for one. */
  side: AppFrameSideLabels | null;
  setSide: (side: AppFrameSideLabels | null) => void;
}

/** Null outside a frame: a header or a side navigation used alone has no menu to open. */
export const AppFrameContext = createContext<AppFrameState | null>(null);
