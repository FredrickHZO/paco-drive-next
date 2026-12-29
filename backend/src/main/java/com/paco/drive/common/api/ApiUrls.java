package com.paco.drive.common.api;

import jakarta.enterprise.context.ApplicationScoped;
import lombok.RequiredArgsConstructor;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Absolute URLs of API resources, on the origin the client used (contract): Location, an upload's url, later
 * downloadUrl.
 */
@ApplicationScoped
@RequiredArgsConstructor
public class ApiUrls {

    private final CurrentClient currentClient;

    /** /api/v1 */
    @ConfigProperty(name = "quarkus.rest.path")
    String restPath;

    /** path starts with a slash: /uploads/up_7f3a */
    public String absolute(String path) {
        return currentClient.getOrigin() + restPath + path;
    }
}
