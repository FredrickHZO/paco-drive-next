import { createContext } from "react";

/**
 * An action among these buttons is running: the others wait, disabled, while the pending one keeps its spinner and
 * its focus. A pattern that runs actions, such as a dialog, provides it.
 */
export const ActionPendingContext = createContext(false);
