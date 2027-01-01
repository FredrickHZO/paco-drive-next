import { useContext, useLayoutEffect } from "react";
import { AppFrameContext } from "./AppFrame.context";
import * as styles from "./AppFrameSide.css";
import type { AppFrameSideProps } from "./AppFrameSide.props";

/**
 * The side column: 3 of the 16 columns from lg by default, as tall as the screen under the header. Narrower, it opens
 * as a menu inside the page, under the header, edge to edge, and pushes the content down. Its being there gives the
 * header its menu button.
 */
export const AppFrameSide = ({ openLabel, closeLabel, children, ref, ...data }: AppFrameSideProps) => {
  const frame = useContext(AppFrameContext);
  const setSide = frame?.setSide;
  const isMenuOpen = frame?.isMenuOpen ?? false;

  // Before the first paint, so the header never shows without its menu button.
  useLayoutEffect(() => {
    setSide?.({ openLabel, closeLabel });
    return () => {
      setSide?.(null);
    };
  }, [setSide, openLabel, closeLabel]);

  return (
    <aside
      {...data}
      ref={ref}
      className={styles.root({ isMenuOpen })}
    >
      {children}
    </aside>
  );
};
