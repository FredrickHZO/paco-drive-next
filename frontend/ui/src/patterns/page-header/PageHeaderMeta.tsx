import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./PageHeaderMeta.css";
import type { PageHeaderMetaProps } from "./PageHeaderMeta.props";

/** A gray line under the title. */
export const PageHeaderMeta = ({ children, isTruncated = false, ref, ...data }: PageHeaderMetaProps) => (
  <p
    {...data}
    ref={ref}
    className={styles.root}
  >
    <OverflowText isTruncated={isTruncated}>
      {children}
    </OverflowText>
  </p>
);
