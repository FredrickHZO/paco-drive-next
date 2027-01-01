import { assignInlineVars } from "@vanilla-extract/dynamic";
import { ProgressBar as AriaProgressBar, Label } from "react-aria-components";
import { useSurface } from "../../foundations/surface.context";
import * as styles from "./ProgressBar.css";
import type { ProgressBarProps } from "./ProgressBar.props";

const NOTHING_YET = 0;

/**
 * A bar filled over its track, as wide as the room it is given, with what it measures and its value above it when
 * the app gives them.
 */
export const ProgressBar = ({
  value = NOTHING_YET,
  isIndeterminate = false,
  label,
  valueText,
  size = "sm",
  surface,
  ref,
  ...data
}: ProgressBarProps) => {
  const shownSurface = useSurface(surface);
  const hasTexts = label !== undefined || valueText !== undefined;

  return (
    <AriaProgressBar
      {...data}
      ref={ref}
      value={value}
      isIndeterminate={isIndeterminate}
      className={styles.root}
    >
      {({ percentage = NOTHING_YET }) =>
        <>
          {hasTexts &&
            <span className={styles.texts}>
              {label !== undefined &&
                <Label className={styles.label({ surface: shownSurface })}>
                  {label}
                </Label>
              }

              {valueText !== undefined &&
                <span className={styles.valueText({ surface: shownSurface })}>
                  {valueText}
                </span>
              }
            </span>
          }

          <span className={styles.track({ size, surface: shownSurface })}>
            {/* React Aria's percentage, kept between 0 and 100 whatever the value. */}
            <span
              className={styles.fill({ surface: shownSurface, isIndeterminate })}
              style={assignInlineVars({ [styles.valueVar]: `${percentage}%` })}
            />
          </span>
        </>
      }
    </AriaProgressBar>
  );
};
