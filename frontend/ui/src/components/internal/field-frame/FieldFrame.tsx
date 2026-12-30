import { Input, Label, Text } from "react-aria-components";
import { IconNameEnum } from "../../../primitives/icon/Icon.enums";
import { Icon } from "../../../primitives/icon/Icon";
import * as styles from "./FieldFrame.css";
import type { FieldFrameProps } from "./FieldFrame.props";

// The label, the box with its input, and the line under it, shared by every field. It lives inside the field's React
// Aria element, which ties the label, the input and the texts together.
export const FieldFrame = ({
  label,
  marking,
  markingText,
  helpText,
  isInvalid,
  errors,
  isDisabled,
  placeholder,
  unit,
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

      <div className={styles.boxRow}>
        <div className={styles.box({ isInvalid, isDisabled })}>
          <Input
            className={styles.input}
            placeholder={placeholder ?? undefined}
          />

          {isInvalid &&
            <span className={styles.errorIcon}>
              <Icon name={IconNameEnum.Warning} />
            </span>
          }

          {trailing}
        </div>

        {unit !== undefined &&
          <span className={styles.unit}>
            {unit}
          </span>
        }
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
