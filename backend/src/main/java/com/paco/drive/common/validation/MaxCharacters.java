package com.paco.drive.common.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * At most {@link #value()} characters, counted as a person sees them: Unicode code points after NFC normalisation,
 * as the contract requires ({@code maxLength}). Use it on every string instead of {@code @Size}, which counts Java's
 * UTF-16 units: with {@code @Size} an emoji counts as 2, and an accent typed by macOS as a separate character counts
 * as 1 more. Null is valid ({@code @NotNull} checks presence). Error rule: {@code maxLength}.
 */
@Constraint(validatedBy = MaxCharactersValidator.class)
@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
public @interface MaxCharacters {

    int value();

    String message() default "must be at most {value} characters";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
