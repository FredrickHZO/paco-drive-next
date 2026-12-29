package com.paco.drive.common.error;

import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.exc.InvalidFormatException;
import com.fasterxml.jackson.databind.exc.MismatchedInputException;
import com.fasterxml.jackson.databind.exc.UnrecognizedPropertyException;
import com.paco.drive.common.api.CurrentRequestId;
import com.paco.drive.common.api.ErrorEnvelope;
import com.paco.drive.common.api.FieldError;
import com.paco.drive.common.enums.ErrorCodeEnum;
import com.paco.drive.common.enums.FieldRuleEnum;
import com.paco.drive.common.validation.ViolationRules;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import jakarta.validation.ElementKind;
import jakarta.validation.Path;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.ws.rs.NotAllowedException;
import jakarta.ws.rs.NotFoundException;
import jakarta.ws.rs.NotSupportedException;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.lang.annotation.Annotation;
import java.util.List;
import java.util.Optional;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.jbosslog.JBossLog;
import org.jboss.resteasy.reactive.server.ServerExceptionMapper;

/**
 * The single place that turns exceptions into error responses. Each method handles the exception named above it,
 * turns it into a {@link PacoException}, and {@link #render} writes the contract's envelope.
 */
@JBossLog
@RequiredArgsConstructor
public class GlobalExceptionHandler {

    private final CurrentRequestId currentRequestId;

    @ServerExceptionMapper(PacoException.class)
    public Response onRuleFailed(PacoException exception) {
        return render(exception);
    }

    @ServerExceptionMapper(NotFoundException.class)
    public Response onUnknownPath(NotFoundException exception) {
        PacoException error = new PacoException(ErrorCodeEnum.NOT_FOUND);
        return render(error);
    }

    @ServerExceptionMapper(NotAllowedException.class)
    public Response onUnknownMethod(NotAllowedException exception) {
        PacoException error = new PacoException(ErrorCodeEnum.NOT_FOUND);
        return render(error);
    }

    @ServerExceptionMapper(NotSupportedException.class)
    public Response onUnsupportedMediaType(NotSupportedException exception) {
        PacoException error = new PacoException(ErrorCodeEnum.UNSUPPORTED_MEDIA_TYPE);
        return render(error);
    }

    /** The body is not JSON at all. */
    @ServerExceptionMapper(JsonParseException.class)
    public Response onMalformedJson(JsonParseException exception) {
        PacoException error = new PacoException(ErrorCodeEnum.MALFORMED_REQUEST);
        return render(error);
    }

    /** A value that cannot become its field's type: for an enum field, a value outside the enum. */
    @ServerExceptionMapper(InvalidFormatException.class)
    public Response onInvalidValue(InvalidFormatException exception) {
        String field = pointerOf(exception);
        boolean enumField = exception.getTargetType() != null && exception.getTargetType().isEnum();
        if (enumField) {
            PacoException error = fieldError(field, FieldRuleEnum.ENUM, "unknown value");
            return render(error);
        }

        PacoException error = fieldError(field, FieldRuleEnum.TYPE, "wrong type");
        return render(error);
    }

    /**
     * A field the DTO does not declare (contract: {@code additionalProperties: false}). Jackson stops at the first
     * one, so it is reported alone: it is a client bug, never something a user typed.
     */
    @ServerExceptionMapper(UnrecognizedPropertyException.class)
    public Response onUnknownField(UnrecognizedPropertyException exception) {
        String field = pointerOf(exception);
        PacoException error = fieldError(field, FieldRuleEnum.UNKNOWN_FIELD, "unknown field");
        return render(error);
    }

    /** A value of the wrong JSON type: a number for a string, an array for an object, ... */
    @ServerExceptionMapper(MismatchedInputException.class)
    public Response onWrongType(MismatchedInputException exception) {
        String field = pointerOf(exception);
        PacoException error = fieldError(field, FieldRuleEnum.TYPE, "wrong type");
        return render(error);
    }

    /** The framework wraps some Jackson errors (invalid UTF-8, for example) in a 400: unwrap them. */
    @ServerExceptionMapper(WebApplicationException.class)
    public Response onWrappedError(WebApplicationException exception) {
        return switch (exception.getCause()) {
            case InvalidFormatException invalidValue -> onInvalidValue(invalidValue);
            case UnrecognizedPropertyException unknownField -> onUnknownField(unknownField);
            case MismatchedInputException wrongType -> onWrongType(wrongType);
            case JsonProcessingException malformed -> {
                PacoException error = new PacoException(ErrorCodeEnum.MALFORMED_REQUEST);
                yield render(error);
            }
            case null, default -> onUnexpected(exception);
        };
    }

    /** Bean Validation on a request DTO: one entry per invalid field, all in one response. */
    @ServerExceptionMapper(ConstraintViolationException.class)
    public Response onInvalidFields(ConstraintViolationException exception) {
        List<FieldError> errors = exception
            .getConstraintViolations()
            .stream()
            .map(GlobalExceptionHandler::fieldErrorOf)
            .toList();

        PacoException error = new PacoException(ErrorCodeEnum.VALIDATION_FAILED, errors);
        return render(error);
    }

    /** INTERNAL_ERROR; the stack trace goes only to the log, under the requestId. */
    @ServerExceptionMapper(Throwable.class)
    public Response onUnexpected(Throwable throwable) {
        log.error("Unexpected error", throwable);

        PacoException error = new PacoException(ErrorCodeEnum.INTERNAL_ERROR);
        return render(error);
    }

    private Response render(PacoException error) {
        ErrorCodeEnum code = error.getCode();
        log.infof("Rejected %s", code.name());

        ErrorEnvelope body = ErrorEnvelope
            .builder()
            .code(code.getCode())
            .reason(code.name())
            .message(error.getMessage())
            .requestId(currentRequestId.getRequestId())
            .errors(error.getErrors().isEmpty() ? null : error.getErrors())
            .details(error.getDetails())
            .build();

        Response.ResponseBuilder response = Response
            .status(code.getHttpStatus())
            .type(MediaType.APPLICATION_JSON_TYPE)
            .entity(body);

        for (Map.Entry<String, String> header : error.getResponseHeaders().entrySet()) {
            response.header(header.getKey(), header.getValue());
        }

        return response.build();
    }

    private static PacoException fieldError(String field, FieldRuleEnum rule, String message) {
        return PacoException.invalidField(field, rule, message);
    }

    private static FieldError fieldErrorOf(ConstraintViolation<?> violation) {
        String field = pointerOf(violation.getPropertyPath());

        // A validator that knows the exact rule (NodeName, feature validators) attaches it; otherwise the annotation says.
        Optional<FieldRuleEnum> reported = ViolationRules.reportedBy(violation);
        FieldRuleEnum rule = reported.orElseGet(() -> ruleOf(violation.getConstraintDescriptor().getAnnotation()));

        return new FieldError(field, violation.getMessage(), rule);
    }

    /**
     * The contract's {@code FieldError.rule} for Jakarta's own annotations only, whose validators are not ours. Every
     * annotation of ours reports its rule from its validator ({@link ViolationRules}) and never goes here.
     */
    private static FieldRuleEnum ruleOf(Annotation constraint) {
        return switch (constraint) {
            case NotNull notNull -> FieldRuleEnum.REQUIRED;
            case Pattern pattern -> FieldRuleEnum.PATTERN;
            case Min min -> FieldRuleEnum.MINIMUM;
            case Max max -> FieldRuleEnum.MAXIMUM;
            default -> throw new IllegalStateException("No FieldRuleEnum for " + constraint.annotationType().getName());
        };
    }

    /** JSON Pointer of the field Jackson failed on, for example {@code /operations/1/name}; the whole body is "". */
    private static String pointerOf(JsonMappingException exception) {
        StringBuilder pointer = new StringBuilder();
        for (JsonMappingException.Reference reference : exception.getPath()) {
            String segment = reference.getFieldName() != null  ? reference.getFieldName() : String.valueOf(reference.getIndex());
            pointer.append('/').append(segment);
        }

        return pointer.toString();
    }

    /**
     * JSON Pointer of the field Bean Validation failed on. The method and parameter names are skipped, so a violation
     * on the body parameter itself (a missing body) points at the whole body, "".
     */
    private static String pointerOf(Path path) {
        StringBuilder pointer = new StringBuilder();
        for (Path.Node node : path) {
            if (node.getKind() == ElementKind.METHOD || node.getKind() == ElementKind.PARAMETER) {
                continue;
            }
            if (node.getIndex() != null) {
                pointer.append('/').append(node.getIndex());
            }
            if (node.getName() != null) {
                pointer.append('/').append(node.getName());
            }
        }

        return pointer.toString();
    }
}
