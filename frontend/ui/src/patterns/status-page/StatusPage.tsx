import { Heading } from "../../primitives/heading/Heading";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./StatusPage.css";
import type { StatusPageProps } from "./StatusPage.props";

/**
 * A page that is only a status, such as a place that is not there or an error: the icon, the title, what to do, the
 * way out, and a code when there is one. It fills the frame's content, flush left; a page that can show nothing
 * else is a frame with the header alone.
 */
export const StatusPage = ({
  icon,
  title,
  isTruncated = false,
  children,
  actions,
  detail,
  ref,
  ...data
}: StatusPageProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    <span className={styles.wideIcon}>
      <Icon
        name={icon}
        size="xl"
      />
    </span>

    <span className={styles.narrowIcon}>
      <Icon
        name={icon}
        size="lg"
      />
    </span>

    <Heading
      level={1}
      size="large-title"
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

    {detail !== undefined &&
      <p className={styles.detail}>
        <OverflowText isTruncated={isTruncated}>
          {detail}
        </OverflowText>
      </p>
    }

    {actions !== undefined &&
      <div className={styles.actions}>
        {actions}
      </div>
    }
  </div>
);
