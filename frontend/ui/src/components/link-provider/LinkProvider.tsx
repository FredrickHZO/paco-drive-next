import { RouterProvider as AriaLinkProvider } from "react-aria-components";
import type { LinkProviderProps } from "./LinkProvider.props";

/**
 * How the library's links move the app: the app hands its own way once, near its root. The library knows nothing of
 * what is behind it; React Aria's links, which the library's are, follow it.
 */
export const LinkProvider = ({ navigate, useHref, children }: LinkProviderProps) => (
  <AriaLinkProvider
    navigate={navigate}
    useHref={useHref}
  >
    {children}
  </AriaLinkProvider>
);
