import * as styles from "./PageHeaderTitle.css";
import type { PageHeaderTitleProps } from "./PageHeaderTitle.props";

/** The page's title: 42/50 light from md; below it 28/36 on one line, cut with an ellipsis. */
export const PageHeaderTitle = ({ children, ref, ...data }: PageHeaderTitleProps) => (
  <h1
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </h1>
);
