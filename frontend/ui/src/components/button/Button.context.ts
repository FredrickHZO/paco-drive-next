import { createContext } from "react";
import type { ButtonSize } from "./Button.props";

/**
 * An action among these buttons is running: the others wait, disabled, while the pending one keeps its spinner and
 * its focus. A pattern that runs actions, such as a dialog, provides it.
 */
export const ActionPendingContext = createContext(false);

/** A button's size when nothing says otherwise: the size phones always use. */
export const DEFAULT_BUTTON_SIZE: ButtonSize = "lg";

/** The size a button takes when it is given none, where a pattern needs it, such as "sm" in a table's rows. */
export const ButtonSizeContext = createContext<ButtonSize>(DEFAULT_BUTTON_SIZE);
