import * as styles from "./SettingsRow.css";
import type { SettingsRowProps } from "./SettingsRow.props";
import { SettingsRowControls } from "./SettingsRowControls";
import { SettingsRowText } from "./SettingsRowText";

/**
 * One setting or group of settings: what it is on the left, its controls on the right; on phones the text above the
 * controls. Rows one right after the other are parted by a gray line; they carry their own 24px above and below, so
 * they go one under the other, not in a Stack with a gap.
 */
export const SettingsRow = ({ children, ref, ...data }: SettingsRowProps) => (
  <section
    {...data}
    ref={ref}
    className={styles.root}
  >
    {children}
  </section>
);

SettingsRow.Text = SettingsRowText;
SettingsRow.Controls = SettingsRowControls;
