import { Button as AriaButton } from "react-aria-components";
import * as styles from "./ActionLinks.css";
import type { ActionLinksProps } from "./ActionLinks.props";

/** The actions of a toast or a notification: buttons that read as underlined links and wrap like words. */
export const ActionLinks = ({ actions, surface }: ActionLinksProps) => (
  <span className={styles.root}>
    {actions.map((action, index) =>
      <AriaButton
        // biome-ignore lint/suspicious/noArrayIndexKey: two actions may read the same, and they never reorder.
        key={index}
        onPress={action.onPress}
        className={styles.link({ surface })}
      >
        {action.label}
      </AriaButton>
    )}
  </span>
);
