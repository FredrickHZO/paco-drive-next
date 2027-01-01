import { Input } from "react-aria-components";
import { isInError } from "../../../foundations/props";
import { Icon } from "../../../primitives/icon/Icon";
import { FieldLabel } from "../field-label/FieldLabel";
import { FieldMessages } from "../field-messages/FieldMessages";
import * as styles from "./FieldFrame.css";
import type { FieldFrameProps } from "./FieldFrame.props";

/**
 * The label, the box with its input, and the line under it, shared by every field. It lives inside the field's React
 * Aria element, which ties the label, the input and the texts together.
 */
export const FieldFrame = ({
  label,
  isTruncated,
  isRequired,
  hasAsterisk,
  optionalText,
  helpText,
  errors,
  isDisabled,
  control,
  placeholder,
  inputRef,
  inputData,
  unit,
  trailing,
}: FieldFrameProps) => {
  const isInvalid = isInError(errors);
  // Only when it holds something: an empty block would still take its gap from the typing width.
  const hasEnd = isInvalid || (trailing !== undefined && trailing !== null);

  return (
    <div className={styles.root}>
      {label !== undefined &&
        <FieldLabel
          isTruncated={isTruncated}
          label={label}
          isRequired={isRequired}
          hasAsterisk={hasAsterisk}
          optionalText={optionalText}
        />
      }

      <div className={styles.boxRow}>
        <div className={styles.box({ isInvalid, isDisabled })}>
          {control === undefined &&
            <Input
              {...inputData}
              ref={inputRef}
              className={styles.input}
              placeholder={placeholder}
            />
          }

          {control}

          {hasEnd &&
            <span className={styles.end}>
              {isInvalid &&
                <span className={styles.errorIcon}>
                  <Icon name="warning" />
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
        isTruncated={isTruncated}
        helpText={helpText}
        errors={errors}
      />
    </div>
  );
};
