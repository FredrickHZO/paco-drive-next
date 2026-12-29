package com.paco.drive.common.validation;

import com.paco.drive.common.enums.FieldRuleEnum;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.text.Normalizer;

/**
 * Checks {@link MaxCharacters}. Also owns how a character is counted, for {@link MinCharacters} too.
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

        long characters = countCharacters(value);
        if (characters <= maxCharacters) {
            return true;
        }

        ViolationRules.report(context, FieldRuleEnum.MAX_LENGTH, "must be at most " + maxCharacters + " characters");
        return false;
    }

    /** Characters as a person sees them: Unicode code points after NFC normalisation. */
    static long countCharacters(String value) {
        String normalized = Normalizer.normalize(value, Normalizer.Form.NFC);
        return normalized.codePoints().count();
    }
}
