package com.paco.drive.common.validation;

import com.paco.drive.common.enums.FieldRule;
import jakarta.validation.ConstraintValidatorContext;
import jakarta.validation.ConstraintViolation;
import java.util.Optional;
import org.hibernate.validator.constraintvalidation.HibernateConstraintValidatorContext;
import org.hibernate.validator.engine.HibernateConstraintViolation;

/**
 * How a validator says which contract rule a violation breaks, when its annotation alone does not tell (NodeName has
 * six rules; feature validators are unknown to common): the rule travels with the violation as a dynamic payload.
 */
public final class ViolationRules {

    private ViolationRules() {}

    /** Replaces the default violation with one that carries the rule. */
    public static void report(ConstraintValidatorContext context, FieldRule rule, String message) {
        HibernateConstraintValidatorContext hibernateContext = context.unwrap(HibernateConstraintValidatorContext.class);
        hibernateContext.disableDefaultConstraintViolation();
        hibernateContext.withDynamicPayload(rule);
        hibernateContext.buildConstraintViolationWithTemplate(message).addConstraintViolation();
    }

    /** The rule a validator attached, if any. */
    public static Optional<FieldRule> reportedBy(ConstraintViolation<?> violation) {
        HibernateConstraintViolation<?> hibernateViolation = violation.unwrap(HibernateConstraintViolation.class);
        FieldRule rule = hibernateViolation.getDynamicPayload(FieldRule.class);
        return Optional.ofNullable(rule);
    }
}
