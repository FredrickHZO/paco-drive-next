import { assignInlineVars } from "@vanilla-extract/dynamic";
import { useState } from "react";
import { AppFrameContext, type AppFrameSideLabels } from "./AppFrame.context";
import * as styles from "./AppFrame.css";
import type { AppFrameProps } from "./AppFrame.props";
import { AppFrameContent } from "./AppFrameContent";
import { AppFrameHeader } from "./AppFrameHeader";
import { AppFrameSide } from "./AppFrameSide";

/**
 * The app's page: the header across the top, held there while the page scrolls; under it the side column and the
 * content, side by side from lg. Narrower, the side column opens from the header's menu button, inside the page.
 * Dialogs, menus and toasts open above the whole frame.
 */
export const AppFrame = ({
  sideColumns = 3,
  isMenuOpen,
  onMenuOpenChange,
  children,
  ref,
  ...data
}: AppFrameProps) => {
  const [isOwnMenuOpen, setIsOwnMenuOpen] = useState(false);
  const [side, setSide] = useState<AppFrameSideLabels | null>(null);
  const isOpen = isMenuOpen ?? isOwnMenuOpen;

  const changeMenu = (isNowOpen: boolean) => {
    if (isMenuOpen === undefined) {
      setIsOwnMenuOpen(isNowOpen);
    }
    onMenuOpenChange?.(isNowOpen);
  };

  const toggleMenu = () => {
    changeMenu(!isOpen);
  };

  // Reports only a change: an item chosen with the menu already closed reports nothing.
  const closeMenu = () => {
    if (!isOpen) {
      return;
    }
    changeMenu(false);
  };

  const besideTheSide = `span ${styles.PAGE_COLUMNS - sideColumns} / page-end`;
  const contentColumn = side === null ? "page-start / page-end" : besideTheSide;

  return (
    <AppFrameContext value={{ isMenuOpen: isOpen, toggleMenu, closeMenu, side, setSide }}>
      <div
        {...data}
        ref={ref}
        className={styles.root}
        // The side column's lines and the content's, set here so the parts need no arithmetic of their own.
        style={assignInlineVars({
          [styles.sideColumnVar]: `page-start / span ${sideColumns}`,
          [styles.contentColumnVar]: contentColumn,
        })}
      >
        {children}
      </div>
    </AppFrameContext>
  );
};

AppFrame.Header = AppFrameHeader;
AppFrame.Side = AppFrameSide;
AppFrame.Content = AppFrameContent;
