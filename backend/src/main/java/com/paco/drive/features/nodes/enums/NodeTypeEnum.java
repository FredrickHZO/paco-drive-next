package com.paco.drive.features.nodes.enums;

import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * Kind of a node. Stored by constant name ({@code FILE}); the contract spells it in lowercase.
 */
@Getter
@RequiredArgsConstructor
public enum NodeTypeEnum {

    FILE("file"),
    FOLDER("folder");

    /** The value written in JSON, as the contract spells it. */
    @JsonValue
    private final String value;
}
