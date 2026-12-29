# Paco Drive backend: architecture

How the backend code is organised. What the API does is in `docs/api/paco-drive.v1.openapi.yaml`; non-obvious
behaviour is in `docs/implementation/backend.md`. This document only says where code goes and how the layers talk.

## Intent

The old app's code was unreliable and messy. This rewrite must be easy to read and change, by the owner and by AI
agents, years from now. The structure is therefore strict and predictable: for any piece of logic there is exactly
one obvious place for it.

- **Goals:** a thin HTTP layer; all business logic in small single-purpose services; one central error handling
  path; pervasive, safe logging; code that can be read line by line (no generated code).
- **Non-goals:** microservices, hexagonal "ports and adapters" vocabulary, reactive programming, a plugin system.
- **Anti-goals (a failure even if it works):** business rules in controllers or facades; a DTO and a mapper for every
  layer hop; behaviour that differs between web and native clients without being in the contract; logs that contain
  tokens, passwords or file contents.

## Stack (decided)

- **Java 21 + Quarkus 3.40 LTS** (owner's decision on 2026-12-25: stay on the LTS stream, no move to Quarkus 4), Maven
  build, one module in `backend/` of the monorepo.
- **PostgreSQL.** The data is relational throughout: a folder tree with per-folder unique names, spaces, sessions,
  links, trash items and uploads that reference each other, multi-row operations that must be atomic, per-space
  locks, keyset pagination.
- **Flyway** for schema migrations (`src/main/resources/db/migration`, numbered SQL files).
- **Hibernate ORM with Panache**, repository pattern: each repository is an `@ApplicationScoped` class implementing
  `PanacheRepositoryBase<XxxEntity, String>`; entities never run queries themselves (no active record). Relations
  are `@ManyToOne(fetch = LAZY)` only, never `@OneToMany`; enums use `@Enumerated(EnumType.STRING)`. Details in
  `database.md`.
- **No code generators, ever.** No OpenAPI generators, no MapStruct. All code (controllers, DTOs, enums, mappers) is
  deduced from the contract and written by hand. The contract guides development; it is never a code-generation
  input. The one exception is **Lombok**, the owner's explicit choice, for boilerplate on classes (getters, setters,
  constructors, builders).
- **`@JsonPropertyOrder` only on the two envelopes** (`ApiResult`, `ErrorEnvelope`), so every response starts with
  `code`; nowhere else.
- **Jakarta Bean Validation** (Hibernate Validator) for request validation: `@NotNull`, `@Size`, `@Pattern`, `@Min`,
  and so on, on the request DTOs.
- **No Java records.** DTOs, entities and internal results are classes with Lombok:
  - **DTOs** (request and response) and `model` classes: `@Data`. Fields holding a password, token, `access` value or
    signature carry `@ToString.Exclude`, so a logged object never prints them. Response DTOs are created and filled only by mappers.
  - **Entities:** `@Getter @Setter` on the class, never `@Data`: a generated `toString()` walks lazy relations (hidden
    queries, infinite recursion on bidirectional ones) and generated `equals()`/`hashCode()` change when Hibernate
    assigns the ID. Write `equals()`/`hashCode()` by hand only where needed.
  - **The two envelopes** (`ApiResult`, `ErrorEnvelope`): built once and never changed; `ErrorEnvelope` uses a builder.
- **tus is implemented by hand.** No Java tus library fits the contract's extensions (see `backend.md`).

- **Deployment:** Docker on an x86-64 machine (the app and PostgreSQL in containers). Native tools in the app image
  (for example ffmpeg or libvips for HEIC and video thumbnails) are allowed; PostgreSQL is built with ICU so the
  natural name collation works.

Left to the builder: the logging output format details, the exact library for thumbnails.

## Root package and top-level folders

Root package: `com.paco.drive`. It has exactly four folders:

| Folder | What it holds |
|---|---|
| `common` | Application rules and tools shared by every feature, defined by the contract. |
| `infrastructure` | Pure technique: talks to the disk and to libraries. Knows nothing about users, permissions or quotas. |
| `features` | One folder per contract tag: the endpoints and their business logic. |
| `jobs` | Every scheduled job, all in one place. |

Where a class goes, decided by one question each:

- Does it apply a rule of the contract or the application, shared by several features? → `common`.
- Does it talk to something outside the program (disk, system clock, a library's engine)? → `infrastructure`.
- Is it the business of one feature? → that feature.

A class that answers none of them is rethought, never parked in a generic `utils` or `helpers` folder.

### `common`

| Subfolder | Contents |
|---|---|
| `api` | `ApiResult` (the success envelope controllers return), `ErrorEnvelope`, `FieldError`, `CurrentRequestId` (the requestId of the current request, for the envelopes). |
| `enums` | Cross-cutting enums: `SuccessCodeEnum`, `ErrorCodeEnum` (the contract's `x-paco-codes`), `FieldRuleEnum` (the `FieldError.rule` values). |
| `error` | `PacoException` and the single central exception mapper. |
| `filter` | **Every HTTP filter, and nothing else.** Their priorities live only in `FilterOrder`. |
| `logging` | Redaction of secrets, and the `@Logged` interceptor (a CDI interceptor, not an HTTP filter). |
| `security` | The current-user context and the `read`/`write` permission checks (the authentication filter itself is in `filter`). |
| `signedurl` | Signing and verifying signed URLs. |
| `ratelimit` | Rate-limit counters and keys. |
| `pagination` | Keyset cursors and the page type. |
| `naming` | `NodeName` rules, the collision key, auto-rename `(n)`. |
| `id` | Random IDs in the contract's format (a prefix per kind plus 22 base62 characters). |
| `config` | Typed configuration (limits, durations, paths) and framework settings that need code (`NoTypeConversionJacksonCustomizer`). |
| `validation` | Custom validators shared by several features (`@MaxCharacters`; later `@NodeName`, `@Username`). |

### `infrastructure`

Code that talks to something outside the program other than the database. It performs one technical operation and
never decides a business rule.

| Subfolder | Contents |
|---|---|
| `storage` | Write bytes at an offset, read a byte range, move a finished file, delete, check that the storage disk is mounted and is the right one. Also the archive temp area. |
| `zip` | Stream a ZIP from a list of files and entry names. |
| `thumbnail` | Turn an image or video into a thumbnail of a given size. |
| `hashing` | Incremental sha256. |
| `crypto` | Password verification (Argon2id). |
| `clock` | The system clock as an injectable `java.time.Clock`: services and jobs read the time from it, never directly. |

Example: the upload service decides whether a `PATCH` is allowed (upload exists, belongs to the caller, offset
matches, quota, destination). Only then does it ask `storage` to write the bytes. `storage` checks none of that.

### `features`

One folder per contract tag: `server`, `auth`, `me`, `admin`, `spaces`, `nodes`, `batch`, `uploads`, `archives`,
`trash`, `links`, `publiclinks`. Every feature has the same subfolders, even if some are empty at first, so an agent
always knows where things go:

| Subfolder | Contents |
|---|---|
| `controller` | The REST endpoints of this tag. |
| `facade` | One facade per feature, one method per endpoint. |
| `service` | Single-purpose services holding the business logic. |
| `repository` | Database access for this feature's entities. |
| `entity` | JPA entities (tables). |
| `dto/request` | Request bodies, as the contract defines them. |
| `dto/response` | Response `data` payloads, as the contract defines them. |
| `mapper` | Hand-written mappers (CDI beans), called only as the facade's last step: build every response DTO, from an entity, configuration or a model. |
| `model` | Rare: an internal result that is neither an entity nor a response DTO (for example a resolved name plus whether it was auto-renamed). |
| `enums` | Enums of this feature (`NodeTypeEnum`, `ArchiveStatus`, ...). |
| `error` | Exceptions extending `PacoException`, wherever a named type adds clarity or custom behaviour (a `dontRollbackOn`, a `catch`): `<Fact>PacoException`, for example `TokenReusedPacoException`, so a search for `PacoException` finds all of ours and nothing else. The constructor fixes the `ErrorCodeEnum` and `details`, so nobody can build it wrong. A plain failure stays `new PacoException(ErrorCodeEnum.X)`. One that several features recognise goes in `common/error`. |
| `config` | The feature's configuration: an `@ApplicationScoped` class of `@ConfigProperty` fields (`AuthConfig`). |
| `validation` | Custom validators (annotation + validator class) for rules the standard annotations cannot express. |

`uploads` also has a `tus` subfolder for protocol details (headers, `X-HTTP-Method-Override`, bodyless `HEAD`
responses).

### `jobs`

One class per scheduled or startup job: trash auto-purge, upload expiry, archive builds and expiry, thumbnails,
orphan cleanup, the storage probe, resuming unfinished work at startup. A job is triggered by the Quarkus scheduler
or by application startup, never by a controller.

## The layers

```
HTTP request     →  controller  →  facade  →  services  →  repositories
timer / startup  →  job         →  facade  →  services  →  repositories
```

- **Controller:** thin, but it owns what belongs to the edge of the operation: it calls exactly one facade method and
  returns `ApiResult.of(successCode, data)`, choosing the success code (from the facade's result when the code depends
  on the outcome, for example `FOLDER_CREATED` vs `FOLDER_CREATED_RENAMED`). A filter fills in the requestId and sets
  the HTTP status from the code. No business logic, no repository or service calls.
- **Job:** the scheduled counterpart of a controller. It calls one facade method and nothing else, so scheduled work
  goes through the same services, checks and logging as requests.
- **Facade:** orchestration only. One method per endpoint (or per job), calling one or more services in sequence and
  returning the response DTO (or a small result that also tells the outcome the controller needs to pick the code).
  No business rules and no `if` on business data beyond choosing which service to call
  next. The facade method is the **transaction boundary** (`@Transactional`), so every endpoint succeeds fully or
  changes nothing, as the contract requires.
  A private helper shared by several endpoints of a facade (`buildSessionResponse`) may only **read and map**: every
  step that issues or writes something (a session, a token, a row) stays in the endpoint method, so reading that method
  shows everything the endpoint produces. Name the helper by what it builds, never `toXxx` (that is a mapper's name).
- **Service:** all business logic. Each service does one specific thing: a check, a database read or write, a
  transformation, an enrichment. Services throw `PacoException` when a rule fails. Services may call repositories,
  `common` and `infrastructure`.
- **Repository:** database access only, called only by services.

**Operation services (for batch reuse).** Every operation that batch can run (rename, move, trash, and any later
batch operation) has one service that performs the whole operation (checks, change, auto-rename) and returns the result, including
whether the name was changed, from which each facade picks the success code. The
single endpoint's facade and the batch facade both call that same service, so the logic exists once. The batch
facade calls it once per item, each in its own transaction, and records each item's outcome; one item failing never
rolls back the others.

Rules between features:

- A facade may use services of **any** feature (deleting an account uses link, archive and upload services).
- Facades never call other facades. Controllers and jobs never call services directly.
- Services do not call facades.

## Transactions and long-running work

- **Every write has its own visible save call.** A new row: `repository.persist(entity)`. A change to an existing
  row: the service sets the fields, then calls `repository.persist(entity)` right after (`account.setLastLoginAt(now);
  accountRepository.persist(account);`). On a loaded entity the call is redundant for Hibernate, which would save it at
  commit anyway: it is there so every write is visible in the code. A setter on a loaded entity without its save call
  is a bug. The SQL runs at commit, for every write alike.
- **Default:** the facade method is the transaction boundary (`@Transactional`).
- **Exception, for flows that cannot be one transaction:** tus `PATCH` (bytes kept when the connection drops), upload
  finishing (hash and move first, then a short final commit under the per-space lock), archive builds (hours long,
  progress committed as they go), byte removal after a purge, and name-collision retries (a unique-index conflict
  aborts a PostgreSQL transaction, so each retry runs in a new one). There the facade method is **not**
  transactional; the services it calls open their own short transactions, each one complete on its own.
- **Background work started by a request** (an archive build after `POST /archives`, finishing that outlives the
  30-second wait) is handed by a service to a managed executor; the request does not wait for it. After a restart,
  the matching job picks up whatever was left unfinished.
- **Three triggers, all in `jobs/` when they are not HTTP:** the scheduler (`@Scheduled`), application startup
  (observing Quarkus' startup event: resume unfinished finishing and archive builds), and HTTP via controllers. All
  three call facades only.

If a flow fits neither the default nor this exception, stop and ask the owner instead of inventing a third pattern.

## Validation and the code catalog

- **Catalog:** `SuccessCodeEnum` and `ErrorCodeEnum` are hand-written enums, each value carrying its code, reason and HTTP
  status from `x-paco-codes`, kept in sync with the contract by hand in the same change.
- **Request validation:** Bean Validation annotations on the request DTOs (`@NotNull`, `@MaxCharacters(255)`,
  `@Pattern(regexp = "...")`, ...) taken from the contract's constraints. String lengths use `@MaxCharacters`
  (`common/validation`), never `@Size`: the contract counts characters as a person sees them (see the annotation). Where they are not enough (NFC
  normalisation before the name rules, byte lengths, cross-field rules), a hand-written custom validator in a
  `validation` folder (the feature's, or `common/validation` when shared). Field violations are all reported in one
  `VALIDATION_FAILED` response with the contract's `field` and `rule` names. **Which rule a violation reports:** an annotation
  of ours always says it from its validator, `ViolationRules.report(context, rule, message)` (one annotation may break
  several rules, as `@NodeName`, and common never imports a feature's annotation); only Jakarta's own annotations
  (`@NotNull`, `@Pattern`, `@Min`, `@Max`), whose validators are not ours, are translated by the switch in
  `GlobalExceptionHandler.ruleOf`. Never add an annotation of ours to that switch. Unknown body fields are refused by
  Jackson (`quarkus.jackson.fail-on-unknown-properties=true`) and reported alone, at the first one: they are client
  bugs, never user input, so collecting them with the other errors would buy nothing. No runtime schema validator
  reads the OpenAPI file: the contract guides the code, the code does not load the contract.

## Setup scripts (first admin, admin password reset, import)

Some work starts neither from HTTP nor from a timer: creating the first admin, resetting a forgotten admin password,
and importing data from the old Paco Drive.

- They are **scripts the owner keeps privately and runs from the server's shell** (for example through `docker exec`),
  never reachable over the network. They are **not in the repository**: locally they may sit in `backend/scripts/`,
  which is git-ignored. The API exposes nothing for them, not even
  disabled: no endpoint, no startup flag, no first-run wizard.
- They must apply the same rules as the application: the same password hashing and parameters, and the reset ends
  all the admin's sessions and clears the admin's login rate limit.
- The admin changes a known password through the API (`PUT /me/password`); the reset script is only for a forgotten
  one.

This document only fixes those rules; the scripts themselves are written by the owner.

## Code style

- **Names:**

  | Kind | Rule | Example |
  |---|---|---|
  | Interface | prefix `I` | `IFileStorage`, `IThumbnailGenerator` |
  | DTO | prefix `Dto`, suffix `Request` or `Response` | `DtoServerInfoResponse`, `DtoCreateFolderRequest` |
  | Entity | suffix `Entity` | `NodeEntity`, `UserEntity` |
  | Enum | suffix `Enum`, always | `NodeTypeEnum`, `ErrorCodeEnum` |

  Annotations (`@Logged`) take no `I`. Other classes are named by role: `...Controller`, `...Facade`, `...Service`,
  `...Repository`, `...Mapper`.
- **No "smart" one-liners.** The result of a facade, service or repository call always goes into its own local
  variable on its own line, and that variable is then passed on. Never pass such a call directly as an argument or
  chain on it: every intermediate value must be visible in the debugger. Constants and simple getters may be passed
  inline (`ApiResult.of(SuccessCodeEnum.OK, response)`).
  ```java
  DtoServerInfoResponse response = serverFacade.getServerInfo();
  return ApiResult.of(SuccessCodeEnum.OK, response);
  ```
- **Rate limits:** every limit has its own `<Feature>…RateLimitService` (`AuthLoginRateLimitService`,
  `MePasswordRateLimitService`), whatever its size, built on `common/ratelimit/FailureRateLimiter`: the limit of an
  operation is always in one predictable place, and the operation's service stays about the operation. The facade
  counts a failure by catching its named exception.
- **Constants:** one used by a single class stays `private static final` in that class, next to its use
  (`AuthAccessTokenService.LIFETIME`): reading the class shows the value. One shared by several classes, or a value
  that appears in more than one place (a prefix also written in a regex, a header name, a path), gets one home named
  for what it holds: `PrefixEnum` (every ID and token prefix), `HeaderNames`, `IdGenerator.regexOf`. Never a generic
  `Constants` class. Two equal values that are separate decisions (the 32 bytes of a key and of a token) stay separate.
  Values someone may want to change without a deploy go in configuration, not in constants.
- Builders put `.builder()` on its own line, one call per line, indented by 4 spaces.
- **Blank lines:** one after each block (`if`, loop) and between groups of statements; none before `return`.

## Objects passed between layers

Never one object per layer. Only three kinds:

1. **API DTOs** (`dto/request`, `dto/response`): the facade receives a request DTO and returns the response DTO; the
   controller wraps it in `ApiResult`.
2. **Entities**: used by repositories and services.
3. **Internal model classes** (`model`), only when a service must hand back something that is neither an entity nor
   the response. Rare, never by rule.

**Entities never reach a response.** Every entity is always converted to a response DTO, even when the fields are
identical; no entity is ever returned by a facade, seen by a controller or serialised.

- Entities may travel between services through the facade (load a node, check it, resolve its name, save it), so
  every service works on the same loaded entity. The facade passes them along and never changes them.
- **The last step of the facade calls the mapper**, after the whole chain of services, and returns only the DTO.
  Services never map: they return entities, values or settings, so they can be called in any order and hand their
  entity to the next one. Mapping the final result into the output shape is the facade's exit step (as building
  `ApiResult` is the controller's), not business logic. The mapping runs inside the facade's transaction.
- Against N+1 queries: a mapper reads only fields that are already loaded. For lists, the repository loads
  everything the mapper needs in one query (fetch joins); a mapper never triggers a query per row.
- Long-running flows without a facade transaction (see Transactions): the facade still maps last, so the services
  of those flows return data that is fully loaded before their own transaction ends.

**Every response DTO is built by a mapper**, whatever the source (entity, configuration, model). Services never fill
DTOs and never call mappers; the facade calls the mapper once, at the end of its chain. Mappers are `@ApplicationScoped` beans, not static classes, because they need other
beans (the signed-URL service to build `downloadUrl`, other mappers); they hold no state. Never create a class with the
same fields as another just to pass it one layer further.

## Interfaces

Interfaces only where there is a real reason:

- **`infrastructure`:** an interface only where a second implementation is realistic (storage: local disk → NAS;
  the thumbnail library). Everything else is a plain class (`Argon2idPasswordHasher`): an interface with one
  implementation buys nothing, and can be extracted later with an IDE refactoring.
- **Controllers, facades, services, jobs:** plain classes. When a second implementation is really needed, extract
  the interface then (an IDE refactoring).

## Errors

- Services throw one exception type, `PacoException`, carrying an `ErrorCodeEnum` from the catalog and optional
  `details` (the contract's `ErrorDetails`) or field `errors`.
- One central exception mapper turns every exception into the response the contract defines:
  - `PacoException` → its HTTP status and the error envelope;
  - bean-validation failures → `VALIDATION_FAILED` with `field` and `rule`;
  - anything unexpected → `INTERNAL_ERROR` with the `requestId`, logged with its stack trace;
  - on `HEAD` (no body) the reason goes in `Paco-Reason`; on tus requests the tus headers are added.
- No other place builds error responses.

## Logging

Logging is pervasive but safe.

- The server generates a `requestId` for every request (a client-sent `X-Request-Id` is ignored), puts it in the
  logging context (MDC) so every line of that request carries it, and returns it in the envelope and the
  `X-Request-Id` header; jobs get a generated id per run.
- One line in and one line out per request: method, path (with link tokens redacted), status, duration, user id.
- Facade and service methods log `Class.method` entry, exit and duration at `DEBUG` automatically: every facade and
  service class carries `@Logged` (an interceptor in `common/logging`), so none writes these lines by hand. Like every
  CDI interceptor it sees only calls coming from another bean: a call to a method of the same class is not logged.
  Exception: a method a frequent job calls (the storage probe, every minute) carries `@NoClassInterceptors`, so its
  entry and exit lines do not fill the log; the job logs only changes. `@Transactional` on the method still applies.
  Services still log their business decisions by hand; services log their decisions (auto-renamed, quota reserved, fallback
  to root folder, ...) at `DEBUG` or `INFO`; rejected requests (4xx) at `INFO` with their reason; unexpected errors at
  `ERROR` with the stack trace.
- Never logged: passwords, access and refresh tokens, `access` values, signatures (`sig`), link tokens beyond their
  first 4 characters, request or file bodies.
- Production output is structured (JSON); development output is plain text.

## Tests

No tests for now: the owner wants to iterate without them. Do not add tests unless asked. Code still follows the
structure above so that tests can be added later without restructuring.

## Left to the builder

Class and method names inside the rules above; which services an operation is split into; the Java and Quarkus
versions; the thumbnail library.
