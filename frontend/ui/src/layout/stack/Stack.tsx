import * as styles from "./Stack.css";
import type { StackProps } from "./Stack.props";

export const Stack = ({ gap, children }: StackProps) => (
  <div className={styles.root({ gap })}>
    {children}
  </div>
);
