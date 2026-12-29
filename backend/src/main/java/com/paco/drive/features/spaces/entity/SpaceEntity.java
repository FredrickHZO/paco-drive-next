package com.paco.drive.features.spaces.entity;

import com.paco.drive.features.admin.entity.AccountEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "spaces")
@Getter
@Setter
public class SpaceEntity {
    @Id
    @Column(name = "id")
    private String id;

    /** One space per account. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_account_id")
    private AccountEntity owner;

    /**
     * The root folder, which points back to this space. Kept as a plain ID, not an association: Hibernate would insert
     * the space with a null root folder (it is not inserted yet) and fix it later, and the column is NOT NULL. The
     * foreign key is checked at commit (V1), so the space goes in first and the folder right after.
     */
    @Column(name = "root_folder_id")
    private String rootFolderId;
}
