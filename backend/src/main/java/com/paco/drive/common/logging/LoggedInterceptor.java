package com.paco.drive.common.logging;

import com.paco.drive.common.error.PacoException;
import jakarta.annotation.Priority;
import jakarta.interceptor.AroundInvoke;
import jakarta.interceptor.Interceptor;
import jakarta.interceptor.InvocationContext;
import org.jboss.logging.Logger;

/**
 * Implements {@link Logged}: one DEBUG line when a method starts and one when it ends, with its duration.
 * Arguments and return values are never logged (they may hold passwords or tokens).
 */
@Logged
@Interceptor
@Priority(Interceptor.Priority.APPLICATION)
public class LoggedInterceptor {

    @AroundInvoke
    public Object log(InvocationContext context) throws Exception {
        Class<?> target = context.getMethod().getDeclaringClass();
        Logger log = Logger.getLogger(target);
        String method = target.getSimpleName() + "." + context.getMethod().getName();
        long start = System.nanoTime();

        log.debugf("%s: start", method);

        try {
            Object result = context.proceed();
            long millis = elapsedMillis(start);
            log.debugf("%s: done in %dms", method, millis);

            return result;
        } catch (PacoException exception) {
            long millis = elapsedMillis(start);
            log.debugf("%s: rejected with %s after %dms", method, exception.getCode().name(), millis);
            throw exception;
        } catch (Exception exception) {
            long millis = elapsedMillis(start);
            log.debugf("%s: failed with %s after %dms", method, exception.getClass().getSimpleName(), millis);
            throw exception;
        }
    }

    private static long elapsedMillis(long start) {
        return (System.nanoTime() - start) / 1_000_000;
    }
}
