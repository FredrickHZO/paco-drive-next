package com.paco.drive.common.logging;

import jakarta.interceptor.InterceptorBinding;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Logs entry, exit, duration and failure of every public method of the annotated class (or of one method),
 * through {@link LoggedInterceptor}. Put it on every facade and service class instead of writing entry and exit log lines by hand.
 */
@InterceptorBinding
@Retention(RetentionPolicy.RUNTIME)
@Target({ElementType.TYPE, ElementType.METHOD})
public @interface Logged {
}
