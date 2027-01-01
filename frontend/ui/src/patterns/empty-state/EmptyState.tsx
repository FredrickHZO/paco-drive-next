import { Heading } from "../../primitives/heading/Heading";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./EmptyState.css";
import type { EmptyStateProps } from "./EmptyState.props";

/** A place with nothing in it yet: one icon, a title, what to do and an action, flush left, never centred. */
export const EmptyState = ({
  icon,
  title,
  titleLevel = 2,
  isTruncated = false,
  children,
  action,
  ref,
  ...data
}: EmptyStateProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    <span className={styles.icon}>
      <Icon
        name={icon}
        size="lg"
      />
    </span>

    <Heading
      level={titleLevel}
      size="section"
      isTruncated={isTruncated}
    >
      {title}
    </Heading>

    {children !== undefined &&
      <div className={styles.text}>
        <OverflowText isTruncated={isTruncated}>
          {children}
        </OverflowText>
      </div>
    }

    {action !== undefined &&
      <div className={styles.action}>
        {action}
      </div>
    }
  </div>
);
