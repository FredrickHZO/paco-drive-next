package com.paco.drive.common.pagination;

import java.util.List;

/**
 * One page of a keyset-paginated list, and whether more items follow it.
 */
public record Page<T>(List<T> items, boolean hasMore) {
}
