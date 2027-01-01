import { createContext } from "react";

/** Whether a layout renders as a list: its Stack.Item or Grid.Item is then an "li" unless told otherwise. */
export const LayoutListContext = createContext(false);
