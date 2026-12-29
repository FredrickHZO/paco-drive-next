package com.paco.drive.common.validation;

import com.paco.drive.common.enums.FieldRuleEnum;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

/**
 * Checks {@link MinCharacters}.
 */
public class MinCharactersValidator implements ConstraintValidator<MinCharacters, String> {

    private int minCharacters;

    @Override
    public void initialize(MinCharacters annotation) {
        minCharacters = annotation.value();
    }

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) {
            return true;
        }

        long characters = MaxCharactersValidator.countCharacters(value);
        if (characters >= minCharacters) {
            return true;
        }

        ViolationRules.report(context, FieldRuleEnum.MIN_LENGTH, "must be at least " + minCharacters + " characters");
        return false;
    }
}
