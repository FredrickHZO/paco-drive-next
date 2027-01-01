import { assignInlineVars } from "@vanilla-extract/dynamic";
import { useLayoutEffect, useRef, useState } from "react";
import { atEveryBreakpoint, type BreakpointValues } from "../../../foundations/breakpoints";
import { Tooltip } from "../tooltip/Tooltip";
import * as styles from "./OverflowText.css";
import type { OverflowTextProps } from "./OverflowText.props";

const NOT_CUT = "";

/** The values of one set of variables, from where the text is cut. */
const modeVars = (
  set: typeof styles.whiteSpaceVars,
  truncated: BreakpointValues<boolean>,
  cut: string,
  wrapping: string,
) => ({
  [set.sm]: truncated.sm ? cut : wrapping,
  [set.md]: truncated.md ? cut : wrapping,
  [set.lg]: truncated.lg ? cut : wrapping,
  [set.xlg]: truncated.xlg ? cut : wrapping,
  [set.max]: truncated.max ? cut : wrapping,
});

/**
 * A text that wraps, or stays on one line cut with an ellipsis, per breakpoint; while it is cut the whole text shows in
 * the library's tooltip. Every library text that may not fit draws through it, so the two ways are one rule.
 */
export const OverflowText = ({ children, isTruncated, after }: OverflowTextProps) => {
  const textRef = useRef<HTMLSpanElement>(null);
  // The text as the page shows it, elements included, while it is cut; empty while it fits or wraps.
  const [cutText, setCutText] = useState(NOT_CUT);
  const truncated = atEveryBreakpoint(isTruncated);
  const isEverCut = truncated.sm || truncated.md || truncated.lg || truncated.xlg || truncated.max;

  const measure = () => {
    const text = textRef.current;
    if (text === null) {
      return;
    }
    const isCut = getComputedStyle(text).whiteSpace === "nowrap" && text.scrollWidth > text.clientWidth;
    setCutText(isCut ? (text.textContent ?? NOT_CUT) : NOT_CUT);
  };

  // After every render, since a new text may not fit in the same box.
  useLayoutEffect(measure);

  // And on every change of the room or the letters: a resize, a breakpoint, a font loaded late.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the text's element only exists while it may be cut.
  useLayoutEffect(() => {
    const text = textRef.current;
    if (text === null) {
      return;
    }
    const observer = new ResizeObserver(measure);
    observer.observe(text);
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [isEverCut]);

  // Wrapping at every width, the text is left as it is: no element, no tooltip, the component's own layout.
  if (!isEverCut) {
    return (
      <>
        {children}
        {after}
      </>
    );
  }

  return (
    <Tooltip
      label={cutText}
      isDisabled={cutText === NOT_CUT}
      isFilling
      opensOnTap
    >
      <span
        className={styles.row}
        style={assignInlineVars({
          ...modeVars(styles.whiteSpaceVars, truncated, "nowrap", "normal"),
          ...modeVars(styles.textDisplayVars, truncated, "block", "inline"),
          ...modeVars(styles.rowDisplayVars, truncated, "flex", "block"),
          ...modeVars(styles.afterWhiteSpaceVars, truncated, "pre", "normal"),
        })}
      >
        <span
          ref={textRef}
          className={styles.text}
        >
          {children}
        </span>

        {after !== undefined &&
          <span className={styles.after}>
            {after}
          </span>
        }
      </span>
    </Tooltip>
  );
};
