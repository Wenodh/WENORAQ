# D28 — Separate NestJS Backend — Modular Monolith

**Status:** Confirmed direction

## Decision and alternatives
Next.js frontend plus a separate NestJS modular-monolith backend; avoid premature microservices.

## Functional and business requirements
NestJS owns APIs, authentication, authorization, domain workflows and business logic. PostgreSQL is the data store; Prisma is a candidate subject to licence/feature review. REST uses OpenAPI. Keep modules explicit, controllers thin, critical writes transactional and side effects durable via outbox. Extract services only when measured needs justify it.

## Security, data and implementation implications
Implement this as a documented product requirement, not as proof that the feature exists. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use the same rules across web, mobile, APIs, background jobs and realtime paths where applicable. Do not introduce a paid or metered dependency; follow docs/FREE_ONLY_POLICY.md.

## Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- UI and backend enforcement agree; client-side hiding is never the only control.

## Deferred / not approved
Monorepo layout, package manager, deployment topology, worker separation and extraction thresholds.

## Change governance
If this decision changes, update this file first, then docs/decisions/README.md, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote an open alternative or recommendation to confirmed without owner approval.
