import * as styles from "./PageHeader.css";
import type { PageHeaderProps } from "./PageHeader.props";
import { PageHeaderActions } from "./PageHeaderActions";
import { PageHeaderCrumbs } from "./PageHeaderCrumbs";
import { PageHeaderMeta } from "./PageHeaderMeta";
import { PageHeaderTitle } from "./PageHeaderTitle";

/**
 * The top of a page: where it sits (the crumbs), its title, a line about it, and its actions on the right, level with
 * the bottom of the text.
 */
export const PageHeader = ({ children, ref, ...data }: PageHeaderProps) => (
  <header
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </header>
);

PageHeader.Crumbs = PageHeaderCrumbs;
PageHeader.Title = PageHeaderTitle;
PageHeader.Meta = PageHeaderMeta;
PageHeader.Actions = PageHeaderActions;
