import { useState } from "react";
import { Button as AriaButton, TextField as AriaTextField, Input } from "react-aria-components";
import { IconNameEnum } from "../../primitives/icon/Icon.enums";
import { Icon } from "../../primitives/icon/Icon";
import { FieldFrame } from "../internal/field-frame/FieldFrame";
import * as styles from "./TextField.css";
import { TextFieldTypeEnum } from "./TextField.enums";
import type { TextFieldProps } from "./TextField.props";

const EMPTY = "";

export const TextField = ({
  label,
  value,
  placeholder,
  helpText,
  isInvalid = false,
  errors,
  marking = "none",
  markingText,
  type = TextFieldTypeEnum.Text,
  showPasswordToggle = true,
  ...props
}: TextFieldProps) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const isPassword = type === TextFieldTypeEnum.Password;
  const shownType = isPassword && isRevealed ? TextFieldTypeEnum.Text : type;
  // null is an empty field the caller holds; undefined lets the field hold its own value.
  const shownValue = value === null ? EMPTY : value;
  const isDisabled = props.isDisabled ?? false;

  const hasEye = isPassword && showPasswordToggle;
  const eyeIcon = isRevealed ? IconNameEnum.EyeOff : IconNameEnum.Eye;

  const eye = hasEye ? (
    <AriaButton
      className={styles.eye}
      isDisabled={isDisabled}
      preventFocusOnPress
      onPress={() => setIsRevealed(!isRevealed)}
    >
      <Icon name={eyeIcon} />
    </AriaButton>
  ) : null;

  return (
    <AriaTextField
      {...props}
      value={shownValue}
      type={shownType}
      isInvalid={isInvalid}
    >
      <FieldFrame
        label={label}
        marking={marking}
        markingText={markingText}
        helpText={helpText}
        isInvalid={isInvalid}
        errors={errors}
        isDisabled={isDisabled}
        trailing={eye}
      >
        <Input
          className={styles.input}
          placeholder={placeholder ?? undefined}
        />
      </FieldFrame>
    </AriaTextField>
  );
};
