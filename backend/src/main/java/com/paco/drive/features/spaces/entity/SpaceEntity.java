package com.paco.drive.features.spaces.entity;

import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.nodes.entity.NodeEntity;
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

    /** Points back to this space: the foreign key is checked at commit, so both rows go in one transaction. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "root_folder_id")
    private NodeEntity rootFolder;
}
