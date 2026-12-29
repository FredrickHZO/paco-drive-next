package com.paco.drive.common.api;

import jakarta.enterprise.context.RequestScoped;
import java.net.InetAddress;
import lombok.Getter;
import lombok.Setter;

/**
 * Who sent the current request and how: one instance per request. Written by
 * {@link com.paco.drive.common.filter.ClientAddressFilter}; read by the access log, the HTTPS check and rate limits.
 */
@Getter
@Setter
@RequestScoped
public class CurrentClient {

    /** The client's IP: the socket peer, or the address reported by a trusted proxy. */
    private InetAddress address;

    /** Whether the request reached the server, or the trusted proxy in front of it, over HTTPS. */
    private boolean https;

    /** The origin the client used (https://paco-drive.lan): absolute URLs in responses start with it (contract). */
    private String origin;
}
