package com.paco.drive.common.config;

import jakarta.enterprise.context.ApplicationScoped;
import java.nio.file.Path;
import lombok.Getter;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * Where file content lives on disk.
 */
@Getter
@ApplicationScoped
public class StorageConfig {

    /** The storage root: a bind-mounted host directory in production, holding blobs/, uploads/, archives/. */
    @ConfigProperty(name = "paco.storage.root")
    Path root;
}
