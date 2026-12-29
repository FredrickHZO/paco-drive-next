package com.paco.drive.common.validation;

import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.naming.NodeNames;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.util.Optional;

/**
 * Checks {@link NodeName}: asks NodeNames for the first broken rule and attaches it to the violation (a Hibernate
 * Validator dynamic payload), so the error response names that rule.
 */
public class NodeNameValidator implements ConstraintValidator<NodeName, String> {

    private int maxCharacters;

    @Override
    public void initialize(NodeName annotation) {
        maxCharacters = annotation.maxCharacters();
    }

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) {
            return true;
        }

        String normalized = NodeNames.normalize(value);
        Optional<FieldRuleEnum> broken = NodeNames.ruleBrokenBy(normalized, maxCharacters);
        if (broken.isEmpty()) {
            return true;
        }

        ViolationRules.report(context, broken.get(), "invalid name: " + broken.get().getValue());
        return false;
    }
}
