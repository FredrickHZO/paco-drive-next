package com.paco.drive.common.config;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.MapperFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.cfg.CoercionAction;
import com.fasterxml.jackson.databind.cfg.CoercionInputShape;
import com.fasterxml.jackson.databind.type.LogicalType;
import io.quarkus.jackson.ObjectMapperCustomizer;
import jakarta.inject.Singleton;

/**
 * Request bodies must carry the contract's JSON types. By default Jackson converts the wrong ones instead of
 * refusing them:
 * <pre>
 * "read": "true"                →  true          (string for a boolean)
 * "quotaBytes": "10737418240"   →  10737418240   (string for a number)
 * "username": 123               →  "123"         (number for a string)
 * "quotaBytes": 10.7            →  10            (decimal silently truncated)
 * </pre>
 * With these conversions off, each of them is {@code VALIDATION_FAILED} with rule {@code type}. Quarkus has no
 * property for this, so it is set here, on the application's single ObjectMapper.
 */
@Singleton
public class NoTypeConversionJacksonCustomizer implements ObjectMapperCustomizer {

    @Override
    @SuppressWarnings("deprecation") // MapperFeature.ALLOW_COERCION_OF_SCALARS: still the switch for numbers and booleans
    public void customize(ObjectMapper objectMapper) {
        objectMapper.configure(MapperFeature.ALLOW_COERCION_OF_SCALARS, false);
        objectMapper.configure(DeserializationFeature.ACCEPT_FLOAT_AS_INT, false);
        objectMapper
            .coercionConfigFor(LogicalType.Textual)
            .setCoercion(CoercionInputShape.Integer, CoercionAction.Fail)
            .setCoercion(CoercionInputShape.Float, CoercionAction.Fail)
            .setCoercion(CoercionInputShape.Boolean, CoercionAction.Fail);
    }
}
