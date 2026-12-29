package com.paco.drive.features.admin.dto.response;

import com.paco.drive.features.me.dto.response.DtoAccountResponse;
import java.time.Instant;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

/**
 * An account as the admin sees it (contract schema {@code User}): the {@code Account} fields, then these.
 */
@Data
@EqualsAndHashCode(callSuper = true)
@ToString(callSuper = true)
public class DtoUserResponse extends DtoAccountResponse {

    private boolean disabled;
    private Instant createdAt;

    /** Null until the first login: written as null, never left out. */
    private Instant lastLoginAt;
}
