# Paco Drive

A self-hosted file drive for a household, running on the LAN. This is a full rewrite of both the backend and the frontend.

Monorepo:
- `/docs`: contract and documentation.
- `/backend`: Java + Quarkus API (PostgreSQL). The frontend (React/Next.js) does not exist yet.

## Read before working

- `PRODUCT.md`: users, purpose, constraints, product decisions.
- `docs/api/paco-drive.v1.openapi.yaml`: the API contract and the source of truth for behaviour, response codes included.
- `docs/implementation/backend.md` or `docs/implementation/frontend.md`: non-obvious behaviour and traps, for the side you are working on.
- Backend work: `docs/implementation/backend-architecture.md` (structure, layers, naming and code style; binding) and
  `docs/implementation/database.md` (schema).
- Plans of the work in progress: `docs/superpowers/plans/` (the newest plan is the next thing to execute).

## Rules

- **Contract first:** change the contract before (or together with) any code that changes API behaviour.
- **Reliability over features:** never trade data safety for convenience.
- **Open decisions:** `docs/implementation/backend.md` and `PRODUCT.md` list them. Ask the owner; do not invent answers.
- **The owner reviews every slice personally:** stop at the end of each plan, show the result, and do not commit
  until the owner says so. No tests until the owner asks; no code generators (Lombok is the only exception).
