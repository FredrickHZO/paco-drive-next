package com.paco.drive.common.net;

import io.netty.util.NetUtil;
import java.net.InetAddress;
import java.util.Optional;

/**
 * IP addresses written as text, parsed without ever asking DNS: InetAddress.getByName would resolve a host name, so a
 * header could make the server query the network.
 */
public final class IpLiterals {

    private IpLiterals() {}

    /** The address, or empty when the text is not an IPv4 or IPv6 literal. */
    public static Optional<InetAddress> parse(String text) {
        InetAddress address = NetUtil.createInetAddressFromIpAddressString(text.trim());
        return Optional.ofNullable(address);
    }
}
