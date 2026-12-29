package com.paco.drive.features.admin.validation;

import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.validation.ViolationRules;
import com.paco.drive.features.admin.dto.request.DtoPermissionsRequest;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

/**
 * Checks {@link AtLeastOnePermission}. Missing permissions or a missing flag count as valid here: their @NotNull
 * reports them as required, and reporting atLeastOnePermission too would give one problem two errors.
 */
public class AtLeastOnePermissionValidator implements ConstraintValidator<AtLeastOnePermission, DtoPermissionsRequest> {

    @Override
    public boolean isValid(DtoPermissionsRequest permissions, ConstraintValidatorContext context) {
        if (permissions == null || permissions.getRead() == null || permissions.getWrite() == null) {
            return true;
        }

        if (permissions.getRead() || permissions.getWrite()) {
            return true;
        }

        ViolationRules.report(context, FieldRuleEnum.AT_LEAST_ONE_PERMISSION, "read or write must be true");
        return false;
    }
}
