package com.paco.drive.common.pagination;

import jakarta.enterprise.context.ApplicationScoped;
import java.util.List;

/**
 * Builds a page from rows fetched with {@link PageLimit#fetchSize}: the extra row, when there, is cut and means
 * another page follows.
 */
@ApplicationScoped
public class PageMapper {

    public <T> Page<T> toPage(List<T> fetched, int limit) {
        Page<T> page = new Page<>();
        if (fetched.size() > limit) {
            page.setItems(fetched.subList(0, limit));
            page.setMore(true);
        } else {
            page.setItems(fetched);
            page.setMore(false);
        }

        return page;
    }
}
