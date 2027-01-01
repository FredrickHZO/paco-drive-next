import { Heading } from "../../primitives/heading/Heading";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import * as styles from "./SettingsRowText.css";
import type { SettingsRowTextProps } from "./SettingsRowText.props";

/** The setting's name and what it does, on the left. */
export const SettingsRowText = ({
  title,
  titleLevel = 2,
  isTruncated = false,
  children,
  ref,
  ...data
}: SettingsRowTextProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    <Heading
      level={titleLevel}
      size="subsection"
      isTruncated={isTruncated}
    >
      {title}
    </Heading>

    {children !== undefined &&
      <div className={styles.description}>
        <OverflowText isTruncated={isTruncated}>
          {children}
        </OverflowText>
      </div>
    }
  </div>
);
