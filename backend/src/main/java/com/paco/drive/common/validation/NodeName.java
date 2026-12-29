package com.paco.drive.common.validation;

import com.paco.drive.common.naming.NodeNames;
import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * A name that follows the contract's NodeName rules ({@link NodeNames}), checked in NFC. A violation reports the one
 * rule that failed first (minLength, maxLength, maxBytes, forbiddenCharacter, trailingDotOrSpace, reservedName), never
 * pattern. Null is valid ({@code @NotNull} checks presence).
 */
@Constraint(validatedBy = NodeNameValidator.class)
@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
public @interface NodeName {

    /** At most this many characters: 255 for a node, 100 for a display name. */
    int maxCharacters() default NodeNames.MAX_CHARACTERS;

    String message() default "invalid name";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
