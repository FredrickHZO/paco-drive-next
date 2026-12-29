package com.paco.drive.features.auth.entity;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.auth.enums.RefreshTokenTransport;
import com.paco.drive.features.auth.enums.SessionEndCause;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "sessions")
@Getter
@Setter
public class SessionEntity {
    @Id
    @Column(name = "id")
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "account_id")
    private AccountEntity account;

    /** Fixed at login. */
    @Enumerated(EnumType.STRING)
    @Column(name = "transport")
    private RefreshTokenTransport transport;

    /** The current refresh token, encrypted, kept only for the 30-second grace. */
    @Column(name = "current_token_encrypted")
    private String currentTokenEncrypted;

    /** The login's {@code deviceName}, to recognise the session in the logs. */
    @Column(name = "device_name")
    private String deviceName;

    @Column(name = "created_at")
    private Instant createdAt;

    @Column(name = "ended_at")
    private Instant endedAt;

    /** Why the session ended. */
    @Enumerated(EnumType.STRING)
    @Column(name = "end_cause")
    private SessionEndCause endCause;
}
