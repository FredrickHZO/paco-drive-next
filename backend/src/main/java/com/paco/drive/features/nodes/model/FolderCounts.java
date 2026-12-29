package com.paco.drive.features.nodes.model;

import lombok.Data;

/**
 * What a folder holds directly, not counting the trash.
 */
@Data
public class FolderCounts {

    private int folderCount;
    private int fileCount;
}
