import { Text } from "react-aria-components";
import { errorLines } from "../../../foundations/props";
import * as styles from "./FieldMessages.css";
import type { FieldMessagesProps } from "./FieldMessages.props";

/**
 * The line under a field or a group: the errors, one per line, or else the help. React Aria ties them to the control.
 */
export const FieldMessages = ({ helpText, errors }: FieldMessagesProps) => {
  const lines = errorLines(errors);

  if (lines.length > 0) {
    return (
      <Text
        slot="errorMessage"
        elementType="div"
        className={styles.errorText}
      >
        {lines.map((error, index) =>
          // biome-ignore lint/suspicious/noArrayIndexKey: two errors may read the same, and they never reorder.
          <div key={index}>
            {error}
          </div>
        )}
      </Text>
    );
  }

  if (helpText === undefined) {
    return null;
  }

  return (
    <Text
      slot="description"
      className={styles.helpText}
    >
      {helpText}
    </Text>
  );
};
