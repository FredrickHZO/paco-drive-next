package com.paco.drive.features.admin.validation;

import com.paco.drive.common.enums.FieldRule;
import com.paco.drive.common.validation.ViolationRules;
import com.paco.drive.features.admin.dto.request.DtoCreateUserRequest;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

/**
 * Checks {@link AtLeastOnePermission}. Missing permissions or a missing flag count as valid here: their @NotNull
 * reports them as required, and reporting atLeastOnePermission too would give one problem two errors.
 */
public class AtLeastOnePermissionValidator implements ConstraintValidator<AtLeastOnePermission, DtoCreateUserRequest.Permissions> {

    @Override
    public boolean isValid(DtoCreateUserRequest.Permissions permissions, ConstraintValidatorContext context) {
        if (permissions == null || permissions.getRead() == null || permissions.getWrite() == null) {
            return true;
        }

        if (permissions.getRead() || permissions.getWrite()) {
            return true;
        }

        ViolationRules.report(context, FieldRule.AT_LEAST_ONE_PERMISSION, "read or write must be true");
        return false;
    }
}
