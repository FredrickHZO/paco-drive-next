package com.paco.drive.common.config;

import com.paco.drive.common.net.IpRange;
import io.quarkus.runtime.Startup;
import jakarta.annotation.PostConstruct;
import jakarta.enterprise.context.ApplicationScoped;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import lombok.Getter;
import org.eclipse.microprofile.config.inject.ConfigProperty;

/**
 * How requests reach the server: the reverse proxies whose X-Forwarded-* headers are believed, and whether plain HTTP
 * is refused. An entry that is not an IP or a network stops the app at startup.
 */
@Startup
@ApplicationScoped
public class HttpConfig {

    /** IPs or networks of the trusted reverse proxies; none means the headers of every peer are ignored. */
    @ConfigProperty(name = "paco.http.trusted-proxies")
    Optional<List<String>> trustedProxies;

    /** Refuse requests that did not arrive over HTTPS (contract); off only in development. */
    @Getter
    @ConfigProperty(name = "paco.http.require-https", defaultValue = "true")
    boolean requireHttps;

    /** Where every endpoint lives (quarkus.rest.path, /api/v1): the refresh cookie's path starts with it. */
    @Getter
    @ConfigProperty(name = "quarkus.rest.path")
    String apiRootPath;

    @Getter
    private List<IpRange> trustedProxyRanges;

    @PostConstruct
    void parseTrustedProxies() {
        List<IpRange> ranges = new ArrayList<>();
        for (String entry : trustedProxies.orElse(List.of())) {
            Optional<IpRange> range = IpRange.parse(entry);
            if (range.isEmpty()) {
                throw new IllegalStateException("paco.http.trusted-proxies: not an IP or a network: " + entry);
            }

            ranges.add(range.get());
        }

        trustedProxyRanges = List.copyOf(ranges);
    }
}
