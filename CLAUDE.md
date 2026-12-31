# Paco Drive

A self-hosted file drive for a household, running on the LAN. This is a full rewrite of both the backend and the frontend.

Monorepo:
- `/docs`: contract and documentation.
- `/backend`: Java + Quarkus API (PostgreSQL).
- `/frontend`: React + Vite single-page application, an npm workspace with `ui` (`@paco/ui`, the Paco suite's
  component library), `core` (`@paco-drive/core`, platform-free API client and rules) and `web` (`@paco-drive/web`).

## Read before working

- `PRODUCT.md`: users, purpose, constraints, product decisions.
- `docs/api/paco-drive.v1.openapi.yaml`: the API contract and the source of truth for behaviour, response codes included.
- `docs/implementation/backend.md` or `docs/implementation/frontend.md`: non-obvious behaviour and traps, for the side you are working on.
- Backend work: `docs/implementation/backend-architecture.md` (structure, layers, naming and code style; binding) and
  `docs/implementation/database.md` (schema).
- Frontend work: `docs/implementation/frontend-architecture.md` (structure, layers, recipe, naming and code style;
  binding) and `DESIGN.md` (tokens and visual rules; binding).
- `docs/roadmap.md`: what the backend implements today and the order of the work ahead.
- Plans of the work in progress: `docs/superpowers/plans/` (the newest plan is the next thing to execute).

## Rules

- **Contract first:** change the contract before (or together with) any code that changes API behaviour.
- **Reliability over features:** never trade data safety for convenience.
- **Who can break it?** For every rule, check and edge case, first decide: can a **user** break it (through the app,
  by mistake or on purpose), or only a **developer** writing a client? Developer-only mistakes get the framework's
  default error and no extra code: the owner writes the clients and fixes them. Handle them only when ignoring the
  mistake would silently save wrong data or open a security hole. Defending against developer mistakes is slop.
- **Open decisions:** `docs/implementation/backend.md` and `PRODUCT.md` list them. Ask the owner; do not invent answers.
- **The owner reviews every slice personally:** stop at the end of each plan, show the result, and do not commit
  until the owner says so. No tests until the owner asks; no code generators (Lombok is the only exception).
