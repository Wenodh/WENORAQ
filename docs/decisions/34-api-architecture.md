# D34 — Hybrid REST and GraphQL API

**Status:** Confirmed direction

## Decision and alternatives
Use REST and GraphQL together over shared application/domain services.

## Functional and business requirements
REST handles auth, CRUD, workflow commands, uploads/downloads and predictable mobile operations; document with OpenAPI. GraphQL is selective for complex dashboard aggregation and client-specific read views. Both styles share business logic, tenant resolution and permissions. GraphQL requires resolver authorization, complexity/depth limits, pagination, batching and N+1 protection.

## Security, data and implementation implications
Treat this as product direction, not proof of implementation. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use consistent rules across web, mobile, APIs, jobs and realtime. Review every dependency, hosted service and licence against docs/FREE_ONLY_POLICY.md before adoption.

## Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- No client-side-only enforcement or unapproved paid dependency.

## Deferred / not approved
GraphQL launch scope, schema strategy, subscriptions, API versioning and rate limits.

## Change governance
If this decision changes, update this file first, then the decision index, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote a recommendation or open alternative to confirmed without owner approval.
