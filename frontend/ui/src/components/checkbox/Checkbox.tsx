import { Checkbox as AriaCheckbox } from "react-aria-components";
import { isInError } from "../../foundations/props";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import { FieldMark } from "../internal/field-mark/FieldMark";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./Checkbox.css";
import type { CheckboxProps } from "./Checkbox.props";

export const Checkbox = ({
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
  isIndeterminate,
  onChange,
  value,
  isReadOnly,
  autoFocus,
  children,
  ref,
  ...data
}: CheckboxProps) => {
  // Inside a group the group decides: a box says it is in error only with errors of its own.
  const isInvalid = isInError(errors) ? true : undefined;
  // A box alone, such as a table's selection column, keeps no empty label beside it.
  const hasLabel = children !== undefined && children !== null;

  return (
    <div className={styles.field}>
      <AriaCheckbox
        {...data}
        inputRef={ref}
        name={name}
        value={value}
        isSelected={isSelected}
        defaultSelected={defaultSelected}
        isIndeterminate={isIndeterminate}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        autoFocus={autoFocus}
        isDisabled={isDisabled}
        isReadOnly={isReadOnly}
        isRequired={isRequired}
        isInvalid={isInvalid}
        validationBehavior="aria"
        className={styles.root}
      >
        <span className={styles.box} />

        {hasLabel &&
          <span className={styles.label}>
            <OverflowText
              isTruncated={isTruncated}
              after={
                <FieldMark
                  isRequired={isRequired}
                  hasAsterisk={hasAsterisk}
                  optionalText={optionalText}
                />
              }
            >
              {children}
            </OverflowText>
          </span>
        }
      </AriaCheckbox>

      <FieldMessages
        isTruncated={isTruncated}
        helpText={helpText}
        errors={errors}
      />
    </div>
  );
};
