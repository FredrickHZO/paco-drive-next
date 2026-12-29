package com.paco.drive.common.filter;

import com.paco.drive.common.api.CurrentClient;
import com.paco.drive.common.api.HeaderNames;
import com.paco.drive.common.config.HttpConfig;
import com.paco.drive.common.net.IpLiterals;
import com.paco.drive.common.net.IpRange;
import io.vertx.core.http.HttpServerRequest;
import jakarta.ws.rs.container.ContainerRequestContext;
import java.net.InetAddress;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;

/**
 * Works out who sent the request and whether it came over HTTPS. A peer that is not a trusted proxy is the client and
 * its X-Forwarded-* headers are ignored. Behind a trusted proxy the client is the right-most X-Forwarded-For entry
 * that is not a trusted proxy (the left-most entries are written by the client and can be anything). Never refuses.
 */
@RequiredArgsConstructor
public class ClientAddressFilter {

    private static final String HTTPS = "https";

    private final HttpConfig httpConfig;
    private final CurrentClient currentClient;

    @ServerRequestFilter(preMatching = true, priority = FilterOrder.REQUEST_CLIENT_ADDRESS)
    public void identifyClient(ContainerRequestContext request, HttpServerRequest connection) {
        String peerText = connection.remoteAddress().hostAddress();
        InetAddress peer = IpLiterals.parse(peerText).orElseThrow();
        String host = request.getHeaderString(HeaderNames.HOST);
        if (!isTrustedProxy(peer)) {
            currentClient.setAddress(peer);
            currentClient.setHttps(connection.isSSL());
            currentClient.setOrigin(originOf(connection.isSSL(), host));
            return;
        }

        InetAddress client = clientBehindProxy(request, peer);
        boolean https = forwardedOverHttps(request);
        List<String> forwardedHosts = forwardedValues(request, HeaderNames.X_FORWARDED_HOST);
        if (!forwardedHosts.isEmpty()) {
            host = forwardedHosts.getLast().trim();
        }

        currentClient.setAddress(client);
        currentClient.setHttps(https);
        currentClient.setOrigin(originOf(https, host));
    }

    private static String originOf(boolean https, String host) {
        if (https) {
            return "https://" + host;
        }

        return "http://" + host;
    }

    // Walks X-Forwarded-For from the right; an entry that is not an IP literal stops the walk at the last trusted hop.
    private InetAddress clientBehindProxy(ContainerRequestContext request, InetAddress peer) {
        List<String> entries = forwardedValues(request, HeaderNames.X_FORWARDED_FOR);
        InetAddress hop = peer;
        for (int index = entries.size() - 1; index >= 0; index--) {
            Optional<InetAddress> entry = IpLiterals.parse(entries.get(index));
            if (entry.isEmpty()) {
                return hop;
            }

            hop = entry.get();
            if (!isTrustedProxy(hop)) {
                return hop;
            }
        }

        return hop;
    }

    // The right-most value is the one our proxy wrote (X-Forwarded-Host too); a trusted proxy that sends no proto means plain HTTP (contract).
    private boolean forwardedOverHttps(ContainerRequestContext request) {
        List<String> values = forwardedValues(request, HeaderNames.X_FORWARDED_PROTO);
        if (values.isEmpty()) {
            return false;
        }

        String lastValue = values.getLast().trim();
        return lastValue.equalsIgnoreCase(HTTPS);
    }

    // Every header line, split on commas: a header may be sent more than once.
    private static List<String> forwardedValues(ContainerRequestContext request, String header) {
        List<String> values = new ArrayList<>();
        List<String> lines = request.getHeaders().getOrDefault(header, List.of());
        for (String line : lines) {
            for (String value : line.split(",")) {
                values.add(value);
            }
        }

        return values;
    }

    private boolean isTrustedProxy(InetAddress address) {
        for (IpRange range : httpConfig.getTrustedProxyRanges()) {
            if (range.contains(address)) {
                return true;
            }
        }

        return false;
    }
}
