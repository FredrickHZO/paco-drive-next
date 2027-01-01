import * as styles from "./AppFrameHeader.css";
import type { AppFrameHeaderProps } from "./AppFrameHeader.props";

/** The frame's top: edge to edge, and held at the top of the screen while the page scrolls under it. */
export const AppFrameHeader = ({ children, ref, ...data }: AppFrameHeaderProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </div>
);
