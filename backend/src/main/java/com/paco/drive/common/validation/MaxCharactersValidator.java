package com.paco.drive.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.text.Normalizer;

/**
 * Checks {@link MaxCharacters}.
 */
public class MaxCharactersValidator implements ConstraintValidator<MaxCharacters, String> {

    private int maxCharacters;

    @Override
    public void initialize(MaxCharacters annotation) {
        maxCharacters = annotation.value();
    }

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) {
            return true;
        }
        String normalized = Normalizer.normalize(value, Normalizer.Form.NFC);
        long characters = normalized.codePoints().count();

        return characters <= maxCharacters;
    }
}
