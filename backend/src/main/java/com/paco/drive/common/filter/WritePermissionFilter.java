package com.paco.drive.common.filter;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.WritePermissionRequired;
import jakarta.ws.rs.container.ResourceInfo;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;

/**
 * Refuses accounts without write permission on {@link WritePermissionRequired} endpoints. Runs after the bearer check
 * (the permission comes from the database through it) and before the body is read: 403 comes before 400 (contract).
 */
@RequiredArgsConstructor
public class WritePermissionFilter {

    private final CurrentSession currentSession;

    @ServerRequestFilter(priority = FilterOrder.REQUEST_WRITE_PERMISSION)
    public void requireWrite(ResourceInfo resource) {
        boolean writeRequired = resource.getResourceMethod().isAnnotationPresent(WritePermissionRequired.class);
        if (!writeRequired || currentSession.getVerifiedSession().isCanWrite()) {
            return;
        }

        throw new PacoException(ErrorCodeEnum.WRITE_PERMISSION_REQUIRED);
    }
}
