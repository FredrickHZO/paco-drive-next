package com.paco.drive.common.api;

import java.util.List;
import lombok.Data;

/**
 * The {@code data} of every paginated list: the page's items and the cursor of the next page.
 */
@Data
public class DtoPageResponse<T> {

    private List<T> items;

    /** Null on the last page: written as null, never left out. */
    private String nextCursor;
}
