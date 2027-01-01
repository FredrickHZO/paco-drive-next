import * as styles from "./PageHeaderMeta.css";
import type { PageHeaderMetaProps } from "./PageHeaderMeta.props";

/** A gray line under the title. */
export const PageHeaderMeta = ({ children, ref, ...data }: PageHeaderMetaProps) => (
  <p
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </p>
);
