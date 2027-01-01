import { useState } from "react";
import { TextField as AriaTextField } from "react-aria-components";
import { isInError } from "../../foundations/props";
import { FieldButton } from "../internal/field-button/FieldButton";
import { FieldFrame } from "../internal/field-frame/FieldFrame";
import type { TextFieldProps } from "./TextField.props";

export const TextField = ({
  label,
  helpText,
  errors,
  isRequired = false,
  hasAsterisk,
  optionalText,
  isDisabled = false,
  isTruncated = false,
  name,
  onFocus,
  onBlur,
  value,
  defaultValue,
  onChange,
  placeholder,
  type = "text",
  hasPasswordToggle = true,
  autoFocus,
  autoComplete,
  maxLength,
  isReadOnly,
  ref,
  ...data
}: TextFieldProps) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const isPassword = type === "password";
  const shownType = isPassword && isRevealed ? "text" : type;
  const hasEye = isPassword && hasPasswordToggle;
  const eyeIcon = isRevealed ? "eye-off" : "eye";

  const eye = hasEye ? (
    <FieldButton
      icon={eyeIcon}
      isDisabled={isDisabled}
      onPress={() => setIsRevealed(!isRevealed)}
    />
  ) : null;

  return (
    <AriaTextField
      name={name}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      type={shownType}
      autoFocus={autoFocus}
      autoComplete={autoComplete}
      maxLength={maxLength}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      isRequired={isRequired}
      isInvalid={isInError(errors)}
      validationBehavior="aria"
    >
      <FieldFrame
        isTruncated={isTruncated}
        label={label}
        isRequired={isRequired}
        hasAsterisk={hasAsterisk}
        optionalText={optionalText}
        helpText={helpText}
        errors={errors}
        isDisabled={isDisabled}
        placeholder={placeholder}
        inputRef={ref}
        inputData={data}
        trailing={eye}
      />
    </AriaTextField>
  );
};
