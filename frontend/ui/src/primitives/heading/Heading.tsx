import { OverflowText } from "../internal/overflow-text/OverflowText";
import * as styles from "./Heading.css";
import type { HeadingLevel, HeadingProps, HeadingSize } from "./Heading.props";

type HeadingElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

const ELEMENT_BY_LEVEL: Record<HeadingLevel, HeadingElement> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
};

const SIZE_BY_LEVEL: Record<HeadingLevel, HeadingSize> = {
  1: "page-title",
  2: "section",
  3: "subsection",
  4: "subsection",
  5: "subsection",
  6: "subsection",
};

export const Heading = ({ level, size, isTruncated = false, children, ref, ...data }: HeadingProps) => {
  const Element = ELEMENT_BY_LEVEL[level];
  const shownSize = size ?? SIZE_BY_LEVEL[level];

  return (
    <Element
      {...data}
      ref={ref}
      className={styles.root({ size: shownSize })}
    >
      <OverflowText isTruncated={isTruncated}>
        {children}
      </OverflowText>
    </Element>
  );
};
