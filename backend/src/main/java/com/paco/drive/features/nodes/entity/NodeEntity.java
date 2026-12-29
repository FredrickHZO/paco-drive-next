package com.paco.drive.features.nodes.entity;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.enums.NodeTypeEnum;
import com.paco.drive.features.spaces.entity.SpaceEntity;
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

/**
 * A file or a folder (table {@code nodes}).
 */
@Entity
@Table(name = "nodes")
@Getter
@Setter
public class NodeEntity {

    /** {@code n_...}, assigned by the application. */
    @Id
    @Column(name = "id")
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "space_id")
    private SpaceEntity space;

    /** Null only for a root folder. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    private NodeEntity parent;

    @Enumerated(EnumType.STRING)
    @Column(name = "type")
    private NodeTypeEnum type;

    /** NFC, as shown. */
    @Column(name = "name")
    private String name;

    /** NFC(full case fold(NFC(name))): the collision key, unique among live siblings. */
    @Column(name = "name_key")
    private String nameKey;

    /** Files only. */
    @Column(name = "size_bytes")
    private Long sizeBytes;

    /** Files only. */
    @Column(name = "mime_type")
    private String mimeType;

    /** Files only. */
    @Column(name = "sha256")
    private String sha256;

    /** Files only: where the bytes are on disk. */
    @Column(name = "storage_key")
    private String storageKey;

    /** Changes on rename, move, trash and restore of this node. */
    @Column(name = "etag")
    private String etag;

    @Column(name = "created_at")
    private Instant createdAt;

    @Column(name = "modified_at")
    private Instant modifiedAt;

    // The four trash fields are set only on a node that was itself moved to the trash.

    @Column(name = "trashed_at")
    private Instant trashedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trashed_by")
    private AccountEntity trashedBy;

    @Column(name = "purge_at")
    private Instant purgeAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "original_parent_id")
    private NodeEntity originalParent;
}
