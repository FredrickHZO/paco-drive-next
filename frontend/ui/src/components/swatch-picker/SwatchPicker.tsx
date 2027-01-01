import { assignInlineVars } from "@vanilla-extract/dynamic";
import { Radio, RadioGroup } from "react-aria-components";
import { choiceKey, isInError } from "../../foundations/props";
import { Icon } from "../../primitives/icon/Icon";
import { OverflowText } from "../../primitives/internal/overflow-text/OverflowText";
import { FieldLabel } from "../internal/field-label/FieldLabel";
import { FieldMessages } from "../internal/field-messages/FieldMessages";
import * as styles from "./SwatchPicker.css";
import type { SwatchOption, SwatchPickerProps } from "./SwatchPicker.props";

/** One colour out of several, as tiles. A radio group underneath, so the arrow keys move the choice. */
export const SwatchPicker = <T extends SwatchOption>({
  label,
  helpText,
  errors,
  isRequired = false,
  hasAsterisk,
  optionalText,
  isDisabled,
  isTruncated = false,
  name,
  onFocus,
  onBlur,
  options,
  value,
  defaultValue,
  onChange,
  isReadOnly,
  ref,
  ...data
}: SwatchPickerProps<T>) => {
  // The caller's own object for the value React Aria hands back.
  const changeValue = (chosenValue: string) => {
    const chosen = options.find((option) => option.value === chosenValue);
    if (chosen === undefined) {
      return;
    }
    onChange?.(chosen);
  };

  return (
    <RadioGroup
      {...data}
      ref={ref}
      name={name}
      value={choiceKey(value, options)}
      defaultValue={choiceKey(defaultValue, options)}
      onChange={changeValue}
      onFocus={onFocus}
      onBlur={onBlur}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
      isInvalid={isInError(errors)}
      validationBehavior="aria"
      orientation="horizontal"
      className={styles.root}
    >
      {label !== undefined &&
        <FieldLabel
          isTruncated={isTruncated}
          label={label}
          isRequired={isRequired}
          hasAsterisk={hasAsterisk}
          optionalText={optionalText}
        />
      }

      <div className={styles.tiles}>
        {options.map((option) =>
          <Radio
            key={option.value}
            value={option.value}
            className={styles.tile}
          >
            <span
              className={styles.swatch}
              style={assignInlineVars({
                [styles.colorVar]: option.color,
                [styles.highlightVar]: option.highlight,
              })}
            >
              <span className={styles.swatchColor} />

              <span className={styles.swatchHighlight} />
            </span>

            <OverflowText isTruncated={isTruncated}>
              {option.label}
            </OverflowText>

            <span className={styles.tick}>
              <Icon name="check" />
            </span>
          </Radio>
        )}
      </div>

      <FieldMessages
        isTruncated={isTruncated}
        helpText={helpText}
        errors={errors}
      />
    </RadioGroup>
  );
};
