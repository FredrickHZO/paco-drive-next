import * as styles from "./SettingsRowControls.css";
import type { SettingsRowControlsProps } from "./SettingsRowControls.props";

/** The setting's controls, on the right; on phones under the text. */
export const SettingsRowControls = ({ children, ref, ...data }: SettingsRowControlsProps) => (
  <div
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </div>
);
