import { assignInlineVars } from "@vanilla-extract/dynamic";
import { type DragEvent, useRef } from "react";
import { Link } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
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
  isTruncated = true,
  progress,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
  ref,
  ...data
}: LinkTileProps) => {
  const isLarge = size === "large";

  // A drag moving between the tile's own parts neither enters nor leaves it, so the app's highlight does not blink.
  // The part entered last decides it: the browser enters the new part before leaving the old one, so only a leave
  // from that part leaves the tile. Safari gives drag events no relatedTarget.
  const isOver = useRef(false);
  const lastEntered = useRef<EventTarget | null>(null);
  // Whether the app took the drag on entering: each part's own enter must then take it too, or the drop goes past.
  const isTaken = useRef(false);

  const enter = (event: DragEvent<HTMLElement>) => {
    lastEntered.current = event.target;
    if (isOver.current) {
      if (isTaken.current) {
        event.preventDefault();
      }
      return;
    }
    isOver.current = true;
    onDragEnter?.(event);
    isTaken.current = event.defaultPrevented;
  };

  const leave = (event: DragEvent<HTMLElement>) => {
    if (event.target !== lastEntered.current) {
      return;
    }
    isOver.current = false;
    lastEntered.current = null;
    onDragLeave?.(event);
  };

  const drop = (event: DragEvent<HTMLElement>) => {
    isOver.current = false;
    lastEntered.current = null;
    onDrop?.(event);
  };

  // The drag events on a box around the link, since React Aria's link takes none; they reach it from the link.
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: it only listens for drags; the link inside is the control.
    <div
      onDragEnter={enter}
      onDragOver={onDragOver}
      onDragLeave={leave}
      onDrop={drop}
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
            <OverflowText isTruncated={isTruncated}>
              {label}
            </OverflowText>
          </span>

          {description !== undefined &&
            <span className={styles.description}>
              <OverflowText isTruncated={isTruncated}>
                {description}
              </OverflowText>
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
