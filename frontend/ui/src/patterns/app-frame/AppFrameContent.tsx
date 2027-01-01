import * as styles from "./AppFrameContent.css";
import type { AppFrameContentProps } from "./AppFrameContent.props";

/**
 * The page's own content, the page's main landmark, with the page's margins and a top and bottom of its own; from lg
 * the columns the side column leaves, all 16 without one.
 */
export const AppFrameContent = ({ children, ref, ...data }: AppFrameContentProps) => (
  <main
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </main>
);
