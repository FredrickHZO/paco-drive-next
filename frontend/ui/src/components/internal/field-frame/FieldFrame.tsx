import { Input } from "react-aria-components";
import { IconNameEnum } from "../../../primitives/icon/Icon.enums";
import { Icon } from "../../../primitives/icon/Icon";
import { FieldLabel } from "../field-label/FieldLabel";
import { FieldMessages } from "../field-messages/FieldMessages";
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
  control,
  placeholder,
  unit,
  trailing,
}: FieldFrameProps) => {
  // Only when it holds something: an empty block would still take its gap from the typing width.
  const hasEnd = isInvalid || (trailing !== undefined && trailing !== null);

  return (
    <div className={styles.root}>
      {label !== undefined &&
        <FieldLabel
          label={label}
          marking={marking}
          markingText={markingText}
        />
      }

      <div className={styles.boxRow}>
        <div className={styles.box({ isInvalid, isDisabled })}>
          {control === undefined &&
            <Input
              className={styles.input}
              placeholder={placeholder ?? undefined}
            />
          }

          {control}

          {hasEnd &&
            <span className={styles.end}>
              {isInvalid &&
                <span className={styles.errorIcon}>
                  <Icon name={IconNameEnum.Warning} />
                </span>
              }

              {trailing}
            </span>
          }
        </div>

        {unit !== undefined &&
          <span className={styles.unit}>
            {unit}
          </span>
        }
      </div>

      <FieldMessages
        helpText={helpText}
        errors={errors}
      />
    </div>
  );
};
