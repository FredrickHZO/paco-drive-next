package com.paco.drive.common.validation;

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
        return characters >= minCharacters;
    }
}
