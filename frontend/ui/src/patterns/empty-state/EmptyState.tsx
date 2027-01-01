import { Heading } from "../../primitives/heading/Heading";
import { Icon } from "../../primitives/icon/Icon";
import * as styles from "./EmptyState.css";
import type { EmptyStateProps } from "./EmptyState.props";

/** A place with nothing in it yet: one icon, a title, what to do and an action, flush left, never centred. */
export const EmptyState = ({ icon, title, titleLevel = 2, children, action, ref, ...data }: EmptyStateProps) => (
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
    >
      {title}
    </Heading>

    {children !== undefined &&
      <div className={styles.text}>
        {children}
      </div>
    }

    {action !== undefined &&
      <div className={styles.action}>
        {action}
      </div>
    }
  </div>
);
