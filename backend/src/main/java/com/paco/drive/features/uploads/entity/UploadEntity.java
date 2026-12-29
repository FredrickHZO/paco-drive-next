package com.paco.drive.features.uploads.entity;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.spaces.entity.SpaceEntity;
import com.paco.drive.features.uploads.enums.UploadStateEnum;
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
@Table(name = "uploads")
@Getter
@Setter
public class UploadEntity {

    /** {@code up_...}. */
    @Id
    @Column(name = "id")
    private String id;

    /** The account that created it: any of its sessions may resume or cancel it. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "account_id")
    private AccountEntity account;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "space_id")
    private SpaceEntity space;

    /** The requested destination folder; no foreign key, it may be purged before the upload ends. */
    @Column(name = "parent_id")
    private String parentId;

    /** NFC. */
    @Column(name = "filename")
    private String filename;

    /** Lowercased, without parameters; null when absent or invalid (sniffed on finishing). */
    @Column(name = "filetype")
    private String filetype;

    /** Unix milliseconds, as sent. */
    @Column(name = "last_modified")
    private Long lastModified;

    /** Lowercase hex, as sent. */
    @Column(name = "sha256")
    private String sha256;

    /** Upload-Metadata as received. */
    @Column(name = "metadata")
    private String metadata;

    @Column(name = "length")
    private Long length;

    /** Bytes stored so far. */
    @Column(name = "upload_offset")
    private Long offset;

    @Enumerated(EnumType.STRING)
    @Column(name = "state")
    private UploadStateEnum state;

    /** The file node, once completed. */
    @Column(name = "node_id")
    private String nodeId;

    @Column(name = "created_at")
    private Instant createdAt;

    /** The last PATCH that stored at least one byte. */
    @Column(name = "last_write_at")
    private Instant lastWriteAt;

    /** Null once every byte arrived. */
    @Column(name = "expires_at")
    private Instant expiresAt;

    /** When it completed, expired, was cancelled or discarded. */
    @Column(name = "ended_at")
    private Instant endedAt;
}
