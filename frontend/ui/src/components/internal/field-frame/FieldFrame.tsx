import { Label, Text } from "react-aria-components";
import { IconNameEnum } from "../../../primitives/icon/Icon.enums";
import { Icon } from "../../../primitives/icon/Icon";
import * as styles from "./FieldFrame.css";
import type { FieldFrameProps } from "./FieldFrame.props";

// The label, the box and the line under it, shared by every field. It lives inside the field's React Aria element,
// so its label and texts are tied to the input there.
export const FieldFrame = ({
  label,
  marking,
  markingText,
  helpText,
  isInvalid,
  errors,
  isDisabled,
  children,
  trailing,
}: FieldFrameProps) => {
  const hasErrors = errors !== undefined && errors.length > 0;

  return (
    <div className={styles.root}>
      {label !== undefined &&
        <Label className={styles.label}>
          {label}

          {marking === "required" &&
            <span className={styles.asterisk}>
              {" *"}
            </span>
          }

          {marking === "optional" && markingText !== undefined &&
            <span className={styles.markingText}>
              {` ${markingText}`}
            </span>
          }
        </Label>
      }

      <div className={styles.box({ isInvalid, isDisabled })}>
        {children}

        {isInvalid &&
          <span className={styles.errorIcon}>
            <Icon name={IconNameEnum.Warning} />
          </span>
        }

        {trailing}
      </div>

      {hasErrors &&
        <Text
          slot="errorMessage"
          elementType="div"
          className={styles.errorText}
        >
          {errors.map((error) =>
            <div key={error}>
              {error}
            </div>
          )}
        </Text>
      }

      {!hasErrors && helpText !== undefined &&
        <Text
          slot="description"
          className={styles.helpText}
        >
          {helpText}
        </Text>
      }
    </div>
  );
};
