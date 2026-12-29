package com.paco.drive.common.pagination;

import java.util.List;
import lombok.Data;

/**
 * One page of a keyset-paginated list.
 */
@Data
public class Page<T> {

    private List<T> items;

    /** Another page follows this one. */
    private boolean more;
}
