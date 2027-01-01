import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./PageHeaderTitle.css";
import type { PageHeaderTitleProps } from "./PageHeaderTitle.props";

/** The page's title: 42/50 light from md, 28/36 below it. */
export const PageHeaderTitle = ({ children, isTruncated = false, ref, ...data }: PageHeaderTitleProps) => (
  <h1
    {...data}
    ref={ref}
    className={styles.root}
  >
    <OverflowText isTruncated={isTruncated}>
      {children}
    </OverflowText>
  </h1>
);
