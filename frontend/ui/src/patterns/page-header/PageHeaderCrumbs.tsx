import { Link } from "react-aria-components";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./PageHeaderCrumbs.css";
import type { PageHeaderCrumbsProps } from "./PageHeaderCrumbs.props";

/**
 * Where the page sits: the places above it as links, "/" between them, the page itself last in ink. Below md, only a
 * link back to the place above, or nothing at the top.
 */
export const PageHeaderCrumbs = ({ parents, current, isTruncated = false, ref, ...data }: PageHeaderCrumbsProps) => {
  const parent = parents.at(-1);

  return (
    <nav
      {...data}
      ref={ref}
      className={styles.root}
    >
      <ol className={styles.trail}>
        {parents.map((crumb, index) =>
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: two places may share a name, and the trail never reorders.
            key={index}
            className={styles.crumb}
          >
            <Link
              href={crumb.href}
              className={styles.link}
            >
              <OverflowText isTruncated={isTruncated}>
                {crumb.label}
              </OverflowText>
            </Link>
          </li>
        )}

        <li className={styles.crumb}>
          <span className={styles.current}>
            <OverflowText isTruncated={isTruncated}>
              {current}
            </OverflowText>
          </span>
        </li>
      </ol>

      {parent !== undefined &&
        <Link
          href={parent.href}
          className={styles.back}
        >
          <Icon
            name="chevron-left"
            size="sm"
          />
          <OverflowText isTruncated={isTruncated}>
            {parent.label}
          </OverflowText>
        </Link>
      }
    </nav>
  );
};
