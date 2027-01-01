import { assignInlineVars } from "@vanilla-extract/dynamic";
import { Link } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import * as styles from "./LinkTile.css";
import type { LinkTileProps } from "./LinkTile.props";

/**
 * A gray tile that leads somewhere: its icon, its name and a line under it, and an arrow. Compact, a 64px row with
 * the arrow on the right; large, a 144px block with a large icon above and the arrow beside the text.
 */
export const LinkTile = ({
  href,
  icon,
  label,
  description,
  size = "compact",
  isHighlighted = false,
  progress,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
  ref,
  ...data
}: LinkTileProps) => {
  const isLarge = size === "large";

  // The drag events on a box around the link, since React Aria's link takes none; they reach it from the link.
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: it only listens for drags; the link inside is the control.
    <div
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={styles.dropArea}
    >
      <Link
        {...data}
        ref={ref}
        href={href}
        className={styles.root({ size, isHighlighted })}
      >
        <span className={styles.icon}>
          <Icon
            name={icon}
            size={isLarge ? "lg" : "md"}
          />
        </span>

        <span className={styles.text}>
          <span className={styles.label}>
            {label}
          </span>

          {description !== undefined &&
            <span className={styles.description}>
              {description}
            </span>
          }
        </span>

        <span className={styles.arrow}>
          <Icon
            name="chevron-right"
            size={isLarge ? "md" : "sm"}
          />
        </span>

        {progress !== undefined &&
          <span
            className={styles.progress}
            style={assignInlineVars({
              [styles.progressVar]: `${progress}%`,
            })}
          />
        }
      </Link>
    </div>
  );
};
