import type { ReactNode } from "react";

export interface LinkProviderProps {
  /**
   * Takes the app to a link's href without reloading the page, such as with the app's own history. Every link of the
   * library inside follows it; without a LinkProvider they are plain links and the browser loads the page.
   */
  navigate: (href: string) => void;
  /** Turns a link's href into the one the browser shows, when the app's paths carry a prefix. As given by default. */
  useHref?: (href: string) => string;
  /** The app, or the part of it whose links follow navigate. */
  children: ReactNode;
}
