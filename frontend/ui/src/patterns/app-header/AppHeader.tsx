import { useContext } from "react";
import { Button } from "../../components/button/Button";
import { SurfaceContext } from "../../foundations/surface.context";
import { AppFrameContext } from "../app-frame/AppFrame.context";
import * as styles from "./AppHeader.css";
import type { AppHeaderProps } from "./AppHeader.props";

/**
 * The dark 48px bar across the top: the menu button where the side column is a menu, the brand, the search, the
 * actions, and a progress line along its bottom edge.
 */
export const AppHeader = ({ brand, search, actions, progress, ref, ...data }: AppHeaderProps) => {
  const frame = useContext(AppFrameContext);
  const side = frame?.side ?? null;
  const isMenuOpen = frame?.isMenuOpen ?? false;

  return (
    <SurfaceContext value="dark">
      <header
        {...data}
        ref={ref}
        className={styles.root}
      >
        {frame !== null && side !== null &&
          <div className={styles.menuPlace}>
            <Button
              kind="ghost"
              size="lg"
              icon={isMenuOpen ? "close" : "menu"}
              label={isMenuOpen ? side.closeLabel : side.openLabel}
              onPress={frame.toggleMenu}
            />
          </div>
        }

        <div className={styles.brand}>
          {brand}
        </div>

        <div className={styles.search}>
          {search}
        </div>

        {actions !== undefined &&
          <div className={styles.actions}>
            {actions}
          </div>
        }

        {progress !== undefined &&
          <div className={styles.progress}>
            {progress}
          </div>
        }
      </header>
    </SurfaceContext>
  );
};
