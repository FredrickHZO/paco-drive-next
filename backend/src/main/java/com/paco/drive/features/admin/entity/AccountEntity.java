package com.paco.drive.features.admin.entity;

import com.paco.drive.features.admin.enums.AccountRoleEnum;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "accounts")
@Getter
@Setter
public class AccountEntity {
    @Id
    @Column(name = "id")
    private String id;

    @Column(name = "username")
    private String username;

    /** Also the name of the account's root folder. */
    @Column(name = "display_name")
    private String displayName;

    @Enumerated(EnumType.STRING)
    @Column(name = "role")
    private AccountRoleEnum role;

    @Column(name = "can_read")
    private Boolean canRead;

    @Column(name = "can_write")
    private Boolean canWrite;

    /** Null means unlimited, allowed only for the admin. */
    @Column(name = "quota_bytes")
    private Long quotaBytes;

    @Column(name = "disabled")
    private Boolean disabled;

    /** Argon2id; the parameters are inside the hash. */
    @Column(name = "password_hash")
    private String passwordHash;

    /** Incremented to invalidate every signed URL of the account at once. */
    @Column(name = "signing_epoch")
    private Integer signingEpoch;

    @Column(name = "created_at")
    private Instant createdAt;

    @Column(name = "last_login_at")
    private Instant lastLoginAt;
}
