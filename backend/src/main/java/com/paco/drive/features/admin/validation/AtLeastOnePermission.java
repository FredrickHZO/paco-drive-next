package com.paco.drive.features.admin.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Read or write, or both: an account with neither is atLeastOnePermission on /permissions (contract).
 */
@Constraint(validatedBy = AtLeastOnePermissionValidator.class)
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface AtLeastOnePermission {

    String message() default "read or write must be true";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
