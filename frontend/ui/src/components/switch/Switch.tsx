import { Switch as AriaSwitch } from "react-aria-components";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./Switch.css";
import type { SwitchProps } from "./Switch.props";

/**
 * For settings that apply at once: the caller acts in onChange, nothing waits for a Save. The label sits above and the
 * state text after the track; a row with its text on the left is a settings row's job, holding a switch with no label.
 */
export const Switch = ({
  label,
  helpText,
  errors,
  isRequired,
  hasAsterisk,
  optionalText,
  isDisabled,
  isTruncated = false,
  name,
  onFocus,
  onBlur,
  isSelected,
  defaultSelected,
  onChange,
  value,
  isReadOnly,
  autoFocus,
  onText,
  offText,
  ref,
  ...data
}: SwitchProps) => (
  <div className={styles.root}>
    <AriaSwitch
      {...data}
      inputRef={ref}
      name={name}
      value={value}
      isSelected={isSelected}
      defaultSelected={defaultSelected}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      autoFocus={autoFocus}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      className={styles.toggle}
    >
      {label !== undefined &&
        <FieldLabel
          isTruncated={isTruncated}
          label={label}
          isRequired={isRequired}
          hasAsterisk={hasAsterisk}
          optionalText={optionalText}
          elementType="span"
        />
      }

      <span className={styles.control}>
        <span className={styles.track}>
          <span className={styles.knob} />
        </span>

        <span className={styles.stateTexts}>
          {onText !== undefined &&
            <span className={styles.onText}>
              {onText}
            </span>
          }

          {offText !== undefined &&
            <span className={styles.offText}>
              {offText}
            </span>
          }
        </span>
      </span>
    </AriaSwitch>

    <FieldMessages
      isTruncated={isTruncated}
      helpText={helpText}
      errors={errors}
    />
  </div>
);
