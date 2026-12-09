# WENORAQ — Agent Instructions

This file provides repository-wide instructions for AI coding agents and human contributors. Read it before making changes.

## 1. Project identity and status

- Product: **WENORAQ — Where better living begins.**
- Category: multi-tenant, white-label Accommodation Operating System for PGs, hostels and co-living operators.
- Initial market: Hyderabad, India; design for broader Indian use.
- This repository is documentation-first with an initial Next.js landing page. Do not assume backend, database, authentication, storage or mobile functionality exists unless verified in the repository.
- Product and architecture decisions are recorded in `docs/PRODUCT_DECISIONS.md`. Detailed design documents remain authoritative for their domain.

## 2. Mandatory zero-cost rule

Read `docs/FREE_ONLY_POLICY.md` before proposing or adding a dependency, provider, SDK, API, hosting service or build service.

- Use only software and services with a verified zero monetary cost for the intended use.
- No paid plans, paid APIs, metered usage, usage-based billing, hidden overages, mandatory credits, paid trials or automatic paid upgrades.
- Do not assume a free tier is permanently free or that a free SDK makes its hosted service free.
- Verify exact licence, current terms, transitive dependencies, quotas, charge triggers, telemetry and self-hosting requirements.
- If reliable production operation cannot be achieved at zero cost, document the limitation and pause that deployment/feature. Never silently substitute a paid provider.
- Do not purchase domains, app-store accounts, hardware, email/SMS services or other external services without explicit owner approval.

## 3. Documentation-first workflow

Before implementation:
1. Read `README.md`, `docs/PRODUCT_DECISIONS.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/SECURITY_PRIVACY.md` and relevant module documents.
2. Confirm whether the requested work is documentation-only or permits source-code changes.
3. Check current repository state and avoid overwriting unrelated work.
4. Keep product requirements, architecture, data model, roadmap and README consistent.
5. Record unresolved items as open; do not invent approval or turn recommendations into confirmed decisions.
6. Make small, reviewable changes with clear commit messages.

When the user says documentation only, do not edit application source, package manifests, lockfiles, deployment settings or infrastructure files. Update documentation only.

## 4. Architecture guardrails

- Prefer a **modular monolith** over premature microservices.
- Web: Next.js + React + TypeScript.
- Backend direction: separate NestJS modular monolith.
- Android direction: React Native + Expo + TypeScript, using the same backend APIs.
- Database direction: PostgreSQL with Prisma subject to current licence/feature review.
- API direction: REST + GraphQL; REST for ordinary resource workflows and GraphQL only where aggregation/client-specific querying justifies it. Both share domain services and authorisation.
- Realtime direction: NestJS WebSocket gateways with Socket.IO; persistent messages/events belong in durable storage.
- UI direction: Tailwind CSS, shadcn/ui and WENORAQ-specific accessible components.
- State direction: TanStack Query for server state, Zustand for lightweight client state, Redux Toolkit only when complexity warrants it. Avoid duplicate sources of truth.
- Authentication direction: custom NestJS authentication. Authentication and tenant/property authorisation are separate concerns.
- File storage direction: provider-neutral StorageService; private local filesystem first; optional self-hosted object storage adapter only when justified. See `docs/FILE_STORAGE.md`.
- These are documented choices/directions, not evidence that dependencies are installed or features implemented. Re-check licence and cost at adoption time.

## 5. Multi-tenancy and authorization

- Tenant/business is the subscription and data-isolation boundary.
- A tenant can own multiple brands; each brand can own multiple properties.
- Users may receive business-, brand- and property-scoped assignments and different roles at different scopes.
- Never trust tenant ID, brand ID, property ID, role, permission, storage key or object path supplied by a client.
- Resolve tenant context from trusted server-side routing and authenticated membership.
- Enforce authorization in backend services and database access; frontend route hiding is not security.
- Shared PostgreSQL mode requires tenant-scoped data, RLS, transaction-local tenant context, composite tenant-aware constraints and cross-tenant negative tests.
- Hybrid deployment may route selected tenants to dedicated databases, but must preserve one authorization/domain model.
- Every WebSocket room join, GraphQL resolver, REST endpoint, background job, file operation, export and support action must enforce the same scope rules.
- Platform Super Admin/support impersonation must be explicit, privileged, reason-coded and audited.

## 6. Data and domain invariants

- Model tenant → brand → property → building → floor → room → bed. A bed/berth is separately allocatable; a room is a physical space.
- Preserve resident occupancy, room transfer, financial and maintenance history.
- Store INR money as integer paise, never floating point.
- Use UTC instants and explicit property IANA time zones; initial India default is `Asia/Kolkata`.
- Financial corrections are auditable adjustments/reversals, not destructive edits.
- Use idempotency for payment, upload completion, notification and other retryable operations.
- Keep subscription entitlements, tenant module configuration and user permissions independent.
- Do not collect Aadhaar or other sensitive resident data by default; minimise personal data and follow `docs/SECURITY_PRIVACY.md`.

## 7. Security and privacy

- Deny by default and apply least privilege.
- Do not log passwords, tokens, OTPs, secrets, private file URLs, document contents or unnecessary personal data.
- Validate inputs on the server; use safe output encoding and secure response headers.
- Protect file uploads against path traversal, MIME spoofing, oversized content, active content and cross-tenant access.
- Do not expose private documents through public static directories or predictable public URLs.
- Do not allow tenant-provided HTML, scripts or arbitrary CSS.
- Keep private complaints and direct messages private.
- Add tests for guessed IDs, cross-tenant reads/writes, exports, realtime subscriptions and file operations.
- Treat security/privacy documents as requirements, not compliance certification; obtain qualified legal review before production.

## 8. Engineering quality

- TypeScript strictness and explicit domain types are preferred.
- Keep domain/application logic out of React components and transport controllers.
- Validate at trust boundaries; avoid unsafe casts and untyped `any`.
- Use transactions for multi-record invariants and financial/occupancy workflows.
- Make background jobs idempotent, tenant-scoped, retryable and observable.
- Document API contracts and keep web/mobile clients aligned.
- Add unit, integration and negative authorization tests for meaningful changes.
- Run relevant formatting, lint, typecheck, tests and build when code is changed; report exactly what ran and what did not.
- Never claim tests/builds passed unless they were actually executed.

## 9. Documentation conventions

- Use Markdown with clear headings, tables and explicit status labels.
- Distinguish **Confirmed**, **Proposed**, **Deferred** and **Not implemented**.
- Link related documents using relative paths.
- Avoid duplicating detailed requirements across documents; link to the authoritative specification.
- Update `README.md`, `docs/PRODUCT_DECISIONS.md`, `docs/ROADMAP.md` and relevant architecture/data/security documents when a material decision changes.
- Keep pricing amounts and commercial terms marked deferred until explicitly approved.
- Do not state that domains, trademarks, providers, licences or availability are verified without evidence.

## 10. Change boundaries

- Do not introduce a paid service or dependency.
- Do not add credentials, secrets, real resident data or production exports to Git.
- Do not make destructive schema/data changes without a migration and recovery plan.
- Do not make cross-tenant access easier for convenience.
- Do not implement speculative features just because they appear in the complete product scope; respect the roadmap and MVP validation.
- If instructions conflict, follow the stricter security/privacy and free-only constraint, and ask the project owner when a product decision is genuinely unresolved.
