# Backend first slice (`GET /server`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create the Quarkus backend skeleton and implement `GET /server` through every layer, so the owner can
review the structure and code style before anything else is built.

**Architecture:** Package-by-feature under `com.paco.drive` (`common`, `infrastructure`, `features`, `jobs`).
Controller → facade → services → (repository), as `docs/implementation/backend-architecture.md` defines. This slice
builds the shared pieces every later endpoint uses: catalog enums, response envelopes, the central exception
handler, request-id logging, typed configuration.

**Tech Stack:** Java 21 (installed on the dev machine), Quarkus 3 (latest LTS), Maven with the Maven Wrapper,
Quarkus REST + Jackson, Lombok, JSON logging.

**Spec:** `docs/implementation/backend-architecture.md`, with `docs/api/paco-drive.v1.openapi.yaml` (behaviour) and
`docs/implementation/backend.md` (envelope and requestId rules).

## Global Constraints

- **No code generators.** No `quarkus create` sample code, no OpenAPI generators, no MapStruct. Every file is written
  by hand. Lombok is the only exception.
- **No Java records.** Classes with Lombok (`@Getter`, `@Builder`, `@AllArgsConstructor`, `@NoArgsConstructor`, ...).
- **No tests.** Verification is compile + run + `curl`.
- **No commits** during the slice. The owner reviews the result first and decides about committing.
- Root package `com.paco.drive`; API base path `/api/v1` (contract `servers`).
- Contract version `1.0.0` (contract `info.version`).
- Never write a code string or HTTP status by hand at a call site: always go through `SuccessCode` / `ErrorCode`.
- `message` is English, for developers; never user data or secrets.
- The server always generates `requestId` (a client `X-Request-Id` is ignored) and sends it in the envelope and in the
  `X-Request-Id` header of **every** response, errors included.
- Unknown paths **and** unknown methods answer `NOT_FOUND` (404) with the error envelope, never 405 or a Quarkus page.
- No database in this slice (no Hibernate ORM, no Flyway, no datasource): `GET /server` does not need one. They come
  with the first slice that stores data.

## Review Focus

- **Null fields in the JSON.** Success `data` fields that the contract types as nullable must serialise as explicit
  `null` in later slices, so no global `non_null` Jackson setting: only the error envelope's optional `errors` and
  `details` are omitted when absent (`@JsonInclude(NON_NULL)` on those two fields).
- **requestId on every log line.** Quarkus REST may run filters and the endpoint on different threads; check that the
  facade's DEBUG line carries the same requestId as the in/out lines.
- **Unknown method on a known path** (`POST /api/v1/server`): must be our 404 `NOT_FOUND` envelope, not 405.
- **Unexpected exceptions** must become `INTERNAL_ERROR` with no stack trace or class name in the body, and the stack
  trace in the log under the requestId.
- **Quarkus built-in error pages** (dev mode shows HTML pages for 404): our handler must win in dev mode too.

---

### Task 1: Project skeleton and configuration

**Files:**
- Create: `backend/pom.xml`
- Create: `backend/mvnw`, `backend/mvnw.cmd`, `backend/.mvn/wrapper/maven-wrapper.properties` (Maven Wrapper, installed
  with the wrapper plugin, not written by hand)
- Create: `backend/src/main/resources/application.properties`
- Create: `backend/src/main/java/com/paco/drive/common/config/PacoConfig.java`

**Interfaces:**
- Produces: `PacoConfig` (`@ConfigMapping(prefix = "paco")`) with nested `server()` group:
  `int phase()`, `long maxFileSizeBytes()`, `long uploadChunkMaxBytes()`, `String publicOrigin()`.

- [ ] **Step 1: Write `backend/pom.xml`** by hand: groupId `com.paco`, artifactId `paco-drive-backend`, Java 21,
  the Quarkus platform BOM pinned to the current 3.x LTS version (look it up on quarkus.io and pin the exact version),
  dependencies `quarkus-rest`, `quarkus-rest-jackson`, `quarkus-arc`, `quarkus-logging-json`, and Lombok (latest
  1.18.x, `provided` scope, also declared in `maven-compiler-plugin` `annotationProcessorPaths`), the
  `quarkus-maven-plugin`.
- [ ] **Step 2: Add the Maven Wrapper** (Maven is not installed): download Apache Maven 3.9.x to a temporary folder
  outside the repo, run `mvn -N wrapper:wrapper` in `backend/`, then delete the temporary Maven.
- [ ] **Step 3: Write `application.properties`:**
  - `quarkus.rest.path=/api/v1`
  - `paco.server.phase=1`
  - `paco.server.upload-chunk-max-bytes=67108864`
  - `paco.server.max-file-size-bytes=107374182400` with the comment `# provisional: the limit is an open decision (backend.md)`
  - `paco.server.public-origin=https://paco-drive.lan` with the comment `# set per installation`
  - logging: console JSON in prod, plain text in `%dev` (`%dev.quarkus.log.console.json=false`); the plain format
    includes `%X{requestId}`; `quarkus.log.category."com.paco.drive".level=INFO`, `%dev` → `DEBUG`.
- [ ] **Step 4: Write `PacoConfig`** with the interface above (`@ConfigMapping`, nested `Server server()` interface).
- [ ] **Step 5: Verify:** `cd backend && ./mvnw quarkus:dev` starts with no errors (Windows: `mvnw.cmd quarkus:dev`).

### Task 2: Catalog enums and response envelopes

**Files:**
- Create: `backend/src/main/java/com/paco/drive/common/enums/SuccessCode.java`
- Create: `backend/src/main/java/com/paco/drive/common/enums/ErrorCode.java`
- Create: `backend/src/main/java/com/paco/drive/common/enums/FieldRule.java`
- Create: `backend/src/main/java/com/paco/drive/common/api/ApiVersion.java`
- Create: `backend/src/main/java/com/paco/drive/common/api/ApiResult.java`
- Create: `backend/src/main/java/com/paco/drive/common/api/SuccessEnvelope.java`
- Create: `backend/src/main/java/com/paco/drive/common/api/ErrorEnvelope.java`
- Create: `backend/src/main/java/com/paco/drive/common/api/FieldError.java`
- Create: `backend/src/main/java/com/paco/drive/common/api/ResponseFactory.java`

**Interfaces:**
- Produces:
  - `SuccessCode` and `ErrorCode`: one constant per catalog entry of the contract's `x-paco-codes`, named by its reason
    (`OK`, `FOLDER_CREATED`, `INTERNAL_ERROR`, `NOT_FOUND`, ...), each with `String code()` (`"PD-S-0000"`),
    `int httpStatus()` and `String defaultMessage()` (a short English sentence, e.g. `"OK."`, `"Unexpected error."`).
    The retired `PD-E-1006` is not included. Copy all entries by hand from `x-paco-codes`.
  - `FieldRule`: one constant per value of the contract's `FieldError.rule` enum, serialised as the contract's exact
    string (`minLength`, `httpsRequired`, ...) via `@JsonValue`.
  - `ApiVersion.CURRENT = "1.0.0"`.
  - `ApiResult<T>`: `SuccessCode code`, `T data`; factory `static <T> ApiResult<T> of(SuccessCode code, T data)`.
  - `SuccessEnvelope<T>`: `code`, `reason`, `message`, `requestId`, `data`.
  - `ErrorEnvelope`: `code`, `reason`, `message`, `requestId`, `List<FieldError> errors` (omitted when null).
  - `FieldError`: `String field`, `FieldRule rule`, `String message`.
  - `ResponseFactory` (`@ApplicationScoped`): `Response success(ApiResult<?> result)` and
    `Response error(ErrorCode code, String message, List<FieldError> errors)`. Both read the current requestId from
    `RequestContext` (Task 3) and set the HTTP status from the enum.

- [ ] **Step 1: Write the three enums** from `x-paco-codes` and the `FieldError.rule` enum of the contract.
- [ ] **Step 2: Write `ApiVersion`, `ApiResult`, the envelopes and `FieldError`** with Lombok (`@Getter`,
  `@Builder`/`@AllArgsConstructor`); `@JsonInclude(JsonInclude.Include.NON_NULL)` only on `ErrorEnvelope.errors`.
- [ ] **Step 3: Write `ResponseFactory`** with the two methods above (JSON media type, status from the enum).
- [ ] **Step 4: Verify:** `./mvnw compile` succeeds.

### Task 3: Central exception handler and request logging

**Files:**
- Create: `backend/src/main/java/com/paco/drive/common/error/PacoException.java`
- Create: `backend/src/main/java/com/paco/drive/common/error/GlobalExceptionHandler.java`
- Create: `backend/src/main/java/com/paco/drive/common/logging/RequestContext.java`
- Create: `backend/src/main/java/com/paco/drive/common/logging/RequestLoggingFilter.java`
- Create: `backend/src/main/java/com/paco/drive/common/logging/LogRedactor.java`

**Interfaces:**
- Consumes: `ErrorCode`, `FieldError`, `ResponseFactory` (Task 2).
- Produces:
  - `PacoException extends RuntimeException`: `ErrorCode code`, `List<FieldError> errors` (may be empty); constructors
    `PacoException(ErrorCode code)`, `PacoException(ErrorCode code, String message)`,
    `PacoException(ErrorCode code, List<FieldError> errors)`. Later slices add `details` when they first need it.
  - `RequestContext` (`@RequestScoped`): `String getRequestId()`, `long getStartNanos()`.
  - `LogRedactor.redactPath(String pathAndQuery)`: keeps only the first 4 characters of a `/public/links/{token}`
    segment and replaces the values of the `access` and `sig` query parameters with `***`.

- [ ] **Step 1: Write `PacoException`.**
- [ ] **Step 2: Write `RequestContext` and `RequestLoggingFilter`:** a `@ServerRequestFilter` that generates the
  requestId (`"req_"` + 16 random lowercase hex characters), stores it in `RequestContext` and in the MDC under
  `requestId`, and logs one INFO line `→ {method} {redactedPath}`; a `@ServerResponseFilter` that adds the
  `X-Request-Id` header to every response and logs one INFO line `← {status} {method} {redactedPath} {ms}ms`.
- [ ] **Step 3: Write `LogRedactor`** as specified above.
- [ ] **Step 4: Write `GlobalExceptionHandler`**: one class with `@ServerExceptionMapper` methods, all going through
  `ResponseFactory.error`:
  - `PacoException` → its code, message (or the code's default), errors; logged at INFO with the reason;
  - JAX-RS `NotFoundException` and `NotAllowedException` → `ErrorCode.NOT_FOUND` (unknown path or method);
  - `Throwable` → `ErrorCode.INTERNAL_ERROR` with the default message; logged at ERROR with the stack trace.
- [ ] **Step 5: Verify:**
  - `curl -i http://localhost:8080/api/v1/nope` → `404`, body
    `{"code":"PD-E-....","reason":"NOT_FOUND","message":"...","requestId":"req_..."}`, header `X-Request-Id` equal to
    the body's `requestId`, no `errors` key.
  - The console shows the `→` and `←` lines with the same requestId.

### Task 4: `GET /server` through every layer

**Files:**
- Create: `backend/src/main/java/com/paco/drive/features/server/controller/ServerController.java`
- Create: `backend/src/main/java/com/paco/drive/features/server/facade/ServerFacade.java`
- Create: `backend/src/main/java/com/paco/drive/features/server/service/ServerInfoService.java`
- Create: `backend/src/main/java/com/paco/drive/features/server/model/ServerInfo.java`
- Create: `backend/src/main/java/com/paco/drive/features/server/mapper/ServerMapper.java`
- Create: `backend/src/main/java/com/paco/drive/features/server/dto/response/ServerInfoResponse.java`

**Interfaces:**
- Consumes: `PacoConfig` (Task 1); `ApiResult`, `SuccessCode`, `ApiVersion`, `ResponseFactory` (Task 2).
- Produces:
  - `ServerController`: `@Path("/server")`, `@GET`, `@Produces(APPLICATION_JSON)`, method `Response getServerInfo()`
    → `responseFactory.success(serverFacade.getServerInfo())`. Nothing else.
  - `ServerFacade` (`@ApplicationScoped`): `ApiResult<ServerInfoResponse> getServerInfo()` → calls
    `serverInfoService.getServerInfo()`, then `serverMapper.toResponse(...)`, returns `ApiResult.of(SuccessCode.OK, ...)`;
    DEBUG lines on entry and exit.
  - `ServerInfoService` (`@ApplicationScoped`): `ServerInfo getServerInfo()`, built from `PacoConfig.server()` and
    `ApiVersion.CURRENT`.
  - `ServerInfo` (model): `apiVersion`, `phase`, `maxFileSizeBytes`, `uploadChunkMaxBytes`, `publicOrigin`.
  - `ServerMapper` (`@ApplicationScoped`): `ServerInfoResponse toResponse(ServerInfo info)`, field by field.
  - `ServerInfoResponse`: the contract's `ServerInfo` schema, same field names and types
    (`String apiVersion`, `int phase`, `long maxFileSizeBytes`, `long uploadChunkMaxBytes`, `String publicOrigin`).

- [ ] **Step 1: Write `ServerInfo` and `ServerInfoResponse`** (Lombok).
- [ ] **Step 2: Write `ServerInfoService` and `ServerMapper`.**
- [ ] **Step 3: Write `ServerFacade` and `ServerController`.**
- [ ] **Step 4: Verify:**
  - `curl -i http://localhost:8080/api/v1/server` → `200`, body
    `{"code":"PD-S-0000","reason":"OK","message":"OK.","requestId":"req_...","data":{"apiVersion":"1.0.0","phase":1,"maxFileSizeBytes":107374182400,"uploadChunkMaxBytes":67108864,"publicOrigin":"https://paco-drive.lan"}}`,
    header `X-Request-Id` equal to `requestId`.
  - `curl -i -X POST http://localhost:8080/api/v1/server` → `404` `NOT_FOUND` envelope.
  - The console shows `→`, the facade's DEBUG entry/exit and `←`, all with the same requestId.
- [ ] **Step 5: STOP.** Report to the owner the file tree and the `curl` outputs, and wait for the owner's personal
  review of structure and code style. Do not start any other endpoint and do not commit.

## Not in this slice

HTTPS enforcement and trusted proxies, authentication, validation (`VALIDATION_FAILED` mapping and custom
validators), `ErrorDetails`, the database (Hibernate ORM, Flyway, PostgreSQL in Docker), `infrastructure`, `jobs`.
They come in the next plans, after the owner approves this slice.
