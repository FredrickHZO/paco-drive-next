package com.paco.drive.common.security;

import jakarta.enterprise.context.RequestScoped;
import lombok.Getter;
import lombok.Setter;

/**
 * The verified session of the current request: one instance per request. Written by
 * {@link com.paco.drive.common.filter.BearerAuthFilter}; empty on public endpoints.
 */
@Getter
@Setter
@RequestScoped
public class CurrentSession {

    private VerifiedSession verifiedSession;
}
