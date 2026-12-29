package com.paco.drive.common.security;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * An endpoint the contract marks {@code security: []}: no bearer is checked and {@code Authorization} is ignored.
 * Every other endpoint requires a bearer, so a forgotten annotation leaves an endpoint closed, never open.
 */
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface PublicEndpoint {
}
