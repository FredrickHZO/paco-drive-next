package com.paco.drive.common.api;

import java.util.List;
import lombok.Data;

/**
 * The {@code data} of a short list that is never paginated: its items only, no cursor.
 */
@Data
public class DtoListResponse<T> {

    private List<T> items;
}
