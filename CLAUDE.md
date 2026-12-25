# Paco Drive

A self-hosted file drive for a household, running on the LAN. This is a full rewrite of both the backend and the frontend.

Monorepo:
- `/docs`: contract and documentation.
- Backend and frontend apps.

## Read before working

- `PRODUCT.md`: users, purpose, constraints, product decisions.
- `docs/api/paco-drive.v1.openapi.yaml`: the API contract and the source of truth for behaviour, response codes included.
- `docs/implementation/backend.md` or `docs/implementation/frontend.md`: non-obvious behaviour and traps, for the side you are working on.

## Rules

- **Contract first:** change the contract before (or together with) any code that changes API behaviour.
- **Reliability over features:** never trade data safety for convenience.
- **Open decisions:** `docs/implementation/backend.md` and `PRODUCT.md` list them. Ask the owner; do not invent answers.
