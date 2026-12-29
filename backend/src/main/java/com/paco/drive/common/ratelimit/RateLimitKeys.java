package com.paco.drive.common.ratelimit;

import java.net.Inet6Address;
import java.net.InetAddress;
import java.util.Arrays;
import java.util.HexFormat;

/**
 * Rate-limit keys of client addresses (contract): IPv4 as is, IPv6 by its /64 prefix, because one device gets a
 * whole /64 and can change the rest at will.
 */
public final class RateLimitKeys {

    private static final int IPV6_PREFIX_BYTES = 8;

    private RateLimitKeys() {}

    public static String ofIp(InetAddress address) {
        if (!(address instanceof Inet6Address)) {
            return address.getHostAddress();
        }

        byte[] prefix = Arrays.copyOf(address.getAddress(), IPV6_PREFIX_BYTES);
        String prefixHex = HexFormat.of().formatHex(prefix);
        return prefixHex + "/64";
    }
}
