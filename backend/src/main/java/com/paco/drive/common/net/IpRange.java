package com.paco.drive.common.net;

import java.net.InetAddress;
import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * A network such as {@code 10.0.0.0/8} or {@code fd00::/8}, or a single address (all its bits).
 */
public final class IpRange {

    private static final Pattern FORMAT = Pattern.compile("^(?<address>[^/]+)(/(?<prefix>[0-9]{1,3}))?$");
    private static final int BITS_PER_BYTE = 8;
    private static final int HIGHEST_BIT_OF_BYTE = 0x80;

    private final byte[] network;
    private final int prefixBits;

    private IpRange(byte[] network, int prefixBits) {
        this.network = network;
        this.prefixBits = prefixBits;
    }

    /** The range, or empty when the text is not an IP literal with an optional prefix that fits it. */
    public static Optional<IpRange> parse(String text) {
        Matcher matcher = FORMAT.matcher(text.trim());
        if (!matcher.matches()) {
            return Optional.empty();
        }

        Optional<InetAddress> address = IpLiterals.parse(matcher.group("address"));
        if (address.isEmpty()) {
            return Optional.empty();
        }

        byte[] network = address.get().getAddress();
        int maxBits = network.length * BITS_PER_BYTE;
        String prefix = matcher.group("prefix");
        int prefixBits = prefix == null ? maxBits : Integer.parseInt(prefix);
        if (prefixBits > maxBits) {
            return Optional.empty();
        }

        IpRange range = new IpRange(network, prefixBits);
        return Optional.of(range);
    }

    /** True when the address has the range's first prefixBits bits; an IPv4 address is never in an IPv6 range. */
    public boolean contains(InetAddress address) {
        byte[] candidate = address.getAddress();
        if (candidate.length != network.length) {
            return false;
        }

        for (int bit = 0; bit < prefixBits; bit++) {
            int byteIndex = bit / BITS_PER_BYTE;
            int mask = HIGHEST_BIT_OF_BYTE >>> (bit % BITS_PER_BYTE);
            if ((candidate[byteIndex] & mask) != (network[byteIndex] & mask)) {
                return false;
            }
        }

        return true;
    }
}
