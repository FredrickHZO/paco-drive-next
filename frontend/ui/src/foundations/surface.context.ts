import { createContext, useContext } from "react";
import type { Surface } from "./props";

/**
 * What the controls inside sit on: a dark bar gives "dark" to its Buttons and Texts, so none is left in dark ink on it.
 * Whatever opens over the page (a dialog, a menu) gives "light" back, since it opens on a light surface of its own.
 */
export const SurfaceContext = createContext<Surface>("light");

/** The surface a control draws for: the one it is given, or else the one around it. */
export const useSurface = (surface: Surface | undefined) => {
  const surfaceAround = useContext(SurfaceContext);
  return surface ?? surfaceAround;
};
