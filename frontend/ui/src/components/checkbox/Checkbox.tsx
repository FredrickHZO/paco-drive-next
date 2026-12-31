import { Checkbox as AriaCheckbox } from "react-aria-components";
import * as styles from "./Checkbox.css";
import type { CheckboxProps } from "./Checkbox.props";

export const Checkbox = ({ children, ...props }: CheckboxProps) => (
  <AriaCheckbox
    {...props}
    validationBehavior="aria"
    className={styles.root}
  >
    <span className={styles.box} />

    {children}
  </AriaCheckbox>
);
