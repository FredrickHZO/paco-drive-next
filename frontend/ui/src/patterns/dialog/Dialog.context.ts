import { createContext } from "react";

/** What the dialog tells its parts: whether it may be dismissed now, so the × follows Esc and the scrim. */
export const DialogStateContext = createContext({ isDismissable: true });
