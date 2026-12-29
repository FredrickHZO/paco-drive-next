package com.paco.drive.common.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * At least {@link #value()} characters, counted like {@link MaxCharacters}: Unicode code points after NFC
 * normalisation ({@code minLength} in the contract). Null is valid ({@code @NotNull} checks presence). Error rule:
 * {@code minLength}.
 */
@Constraint(validatedBy = MinCharactersValidator.class)
@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
public @interface MinCharacters {

    int value();

    String message() default "must be at least {value} characters";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
