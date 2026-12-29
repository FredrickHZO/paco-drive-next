package com.paco.drive.common.filter;

import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.error.PacoException;
import com.paco.drive.common.security.AdminOnly;
import com.paco.drive.common.security.CurrentSession;
import jakarta.ws.rs.container.ResourceInfo;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;

/**
 * Refuses non-admins on {@link AdminOnly} endpoints with ADMIN_REQUIRED. Runs after the bearer check (the role comes
 * from the database through it) and before the body is read: 403 comes before 400 (contract).
 */
@RequiredArgsConstructor
public class AdminOnlyFilter {

    private final CurrentSession currentSession;

    @ServerRequestFilter(priority = FilterOrder.REQUEST_ADMIN_ONLY)
    public void requireAdmin(ResourceInfo resource) {
        boolean adminOnly = resource.getResourceClass().isAnnotationPresent(AdminOnly.class)
            || resource.getResourceMethod().isAnnotationPresent(AdminOnly.class);
        if (!adminOnly || currentSession.getVerifiedSession().isAdmin()) {
            return;
        }

        throw new PacoException(ErrorCodeEnum.ADMIN_REQUIRED);
    }
}
