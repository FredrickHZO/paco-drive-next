package com.paco.drive.common.api;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * A tus protocol endpoint (OPTIONS and POST /uploads, everything on /uploads/{uploadId}): every response it gives,
 * errors included, carries Tus-Resumable, as tus clients require. GET /uploads is plain JSON and is not one.
 */
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface TusEndpoint {
}
