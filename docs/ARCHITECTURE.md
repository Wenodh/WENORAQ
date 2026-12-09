# WENORAQ — System Architecture

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/ARCHITECTURE.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — System Architecture))
   "✨ 1. Approach"
   "✨ 2. Application topology"
   "✨ 3. Logical modules"
   "✨ 4. Ownership hierarchy and authorization"
   "🗄️ 5. Multi-tenant routing and database isolation"
   "✨ Request flow"
   "🗄️ Shared database controls"
   "🗄️ Dedicated database controls"
```

**Status:** Proposed architecture direction; validate implementation details and every dependency before adoption.

## ✨ 1. Approach

Build a **modular monolith**, not microservices. Keep domain boundaries explicit and deploy the backend as one application until measured operational needs justify extraction.

| Layer | Direction |
|---|---|
| Web | Next.js + React + TypeScript |
| API | Separate NestJS modular monolith |
| Database | PostgreSQL |
| ORM/migrations | Prisma candidate; verify current licence and feature requirements |
| Mobile | React Native + Expo + TypeScript; one shared Android app |
| API styles | REST + GraphQL, both sharing domain/application services |
| REST contract | OpenAPI and generated TypeScript clients where useful |
| Realtime | NestJS WebSocket gateways using Socket.IO |
| UI | Tailwind CSS + shadcn/ui + custom WENORAQ components |
| State | TanStack Query for server state; Zustand for lightweight client state; Redux Toolkit only where justified |
| Authentication | Custom NestJS authentication module |
| File storage | Provider-neutral StorageService; private local filesystem first; optional self-hosted object storage later |
| Background work | Start with durable database-backed/outbox patterns; add a self-hosted queue only when justified |

The repository currently contains a landing page and documentation foundation. The architecture above is a documented direction, not an implemented stack.

## ✨ 2. Application topology

```text
Next.js Web ---------------------+
                                 |
React Native / Expo Android -----+---- HTTPS REST / GraphQL ---- NestJS API
                                 |                                  |
                                 |                                  +-- Domain modules
                                 |                                  +-- Socket.IO gateways
                                 |                                  +-- Background workers
                                 |                                  +-- StorageService
                                 |                                  |
                                 |                                  +-- PostgreSQL
                                 |                                  +-- Private file storage
                                 |
                                 +---- Socket.IO realtime connection
```

Web and Android share authentication, business rules, tenant resolution and authorization. The mobile app must not reimplement authoritative business rules.

## ✨ 3. Logical modules

Identity/authentication; tenants/brands/subscriptions; platform administration; properties/spaces/inventory/assets; residents/occupancy; billing/payments; food/mess; workforce; housekeeping; visitors/access; parking; laundry; community; communication/notifications; maintenance; reporting/analytics; file storage; audit.

Modules expose application services and explicit contracts. Avoid direct cross-module table mutation. Use domain events/outbox records for side effects and integrations.

## ✨ 4. Ownership hierarchy and authorization

The business/tenant is the subscription and data-isolation boundary:

`Platform → Tenant/Business → Brand → Property → Building → Floor → Room → Bed`

One tenant may own multiple brands; each brand may own multiple properties. A user can be assigned at business, brand or property scope and may hold different roles at different scopes.

Separate:
- User identity and authentication.
- Tenant membership.
- Brand/property assignment.
- Role and fine-grained permissions.
- Subscription entitlement.
- Tenant module configuration.

A request is allowed only when tenant membership, scope assignment, module configuration, subscription entitlement and user permission all permit it.

## 🗄️ 5. Multi-tenant routing and database isolation

The selected direction is **hybrid isolation**:

- Shared PostgreSQL database/schema is the default for most businesses.
- A tenant may be routed to a dedicated database when justified by isolation, compliance, performance or operational needs.
- A trusted tenant registry maps tenant identity to its database placement.
- The same domain model, authorization policy and API contracts apply to both placements.
- Dedicated databases are an optional capability, not a launch prerequisite.

### ✨ Request flow

1. Resolve the hostname against platform domains and verified tenant-domain registry.
2. Authenticate the user.
3. Resolve tenant membership from trusted server-side identity.
4. Resolve allowed brand/property scope.
5. Evaluate subscription entitlement, module configuration and user permission.
6. Select the tenant's database placement from trusted registry data.
7. Establish database context and execute tenant-scoped work.
8. Record sensitive actions in audit history.

Never trust tenant ID, brand ID, property ID, role, database name or permission supplied by the browser.

### 🗄️ Shared database controls

- Tenant-owned rows carry `tenant_id` directly or through a rigorously protected parent.
- Apply PostgreSQL Row Level Security (RLS) as defence in depth.
- Set tenant context transaction-locally through trusted server code.
- Test pooled connections for context leakage.
- Use composite foreign keys/unique constraints to prevent cross-tenant relationships.
- Add negative integration tests for cross-tenant reads, writes, search, exports, files, realtime and background jobs.
- Platform support and maintenance operations must establish explicit audited context.

### 🗄️ Dedicated database controls

- Resolve database placement only through a protected tenant registry.
- Keep credentials in server-side secret management, never client configuration.
- Apply the same tenant and role authorization even when a database is dedicated.
- Version and test migrations across every supported database placement.
- Backups, restores, export and migration must be tenant-aware.
- Test moving a tenant between shared and dedicated placement without changing public tenant identity.

## 🏗️ 6. API architecture: REST + GraphQL

Both API styles call shared application/domain services; they must not contain separate business rules.

### ✨ REST

Use REST for authentication/session operations, conventional resource CRUD, workflow commands, uploads/downloads, webhooks and predictable mobile operations. Publish an OpenAPI contract and generate typed clients where useful. Version public API paths and apply consistent validation, pagination, error shapes, idempotency and rate limits.

### ✨ GraphQL

Use GraphQL selectively for complex dashboard aggregation and client-specific cross-module read views where it materially reduces over-fetching or request fan-out. Do not expose the entire database as a graph by default.

Required controls:
- Resolver-level authorization and tenant/property scope checks.
- Shared service-layer policies with REST.
- Query depth/complexity limits, pagination and timeouts.
- DataLoader/batching to avoid N+1 access patterns.
- Field-level protection for financial and personal information.
- Avoid unbounded nested queries and expensive arbitrary reports.
- Audit sensitive data exports and high-risk query paths.

GraphQL is not a security bypass and does not replace REST.

## 🔐 7. Authentication and identity

Use a custom NestJS authentication module as the initial identity foundation. Authentication methods in the product direction include email/password, mobile OTP, Google sign-in and possible future passkeys. Implement progressively; email/password can be the first release.

- Use Argon2id (or a currently reviewed secure password-hashing configuration) for passwords.
- Use short-lived access credentials and securely rotated/revocable refresh sessions.
- Store refresh-token verifiers safely; support device/session revocation.
- Implement recovery tokens with short expiry and one-time use.
- Apply login/OTP throttling, abuse controls and security audit events.
- Keep OAuth/OIDC state, nonce, redirect and token validation correct for Google sign-in.
- Treat OTP delivery as a separate provider decision; no paid SMS/email provider is approved.
- Do not log passwords, tokens, OTPs or recovery links.
- Login does not imply tenant/property membership or permission.

Review every external authentication method's current terms and zero-cost feasibility before enabling it.

## 🏗️ 8. Frontend architecture

### ✨ Web

Next.js + React + TypeScript. Use Tailwind CSS for styling, shadcn/ui as a source-customisable accessible component foundation, and WENORAQ-specific components for accommodation workflows such as occupancy boards, bed assignment, resident timelines, finance tables and maintenance queues.

Use design tokens for colours, typography, spacing, radii and responsive behaviour. Tenant branding should be constrained to safe tokens; do not allow arbitrary tenant CSS or scripts.

### ✨ Android

React Native + Expo + TypeScript. Build after the core web workflows and API contracts stabilise. The Android app uses the same backend and authorization. Use native components/adapters where platform capabilities require them; do not assume web components can be reused directly.

### ✨ State ownership

- TanStack Query: server state, cache, mutations, invalidation and synchronisation.
- Zustand: small client-side global state such as UI preferences and transient selections.
- Redux Toolkit: only for a module with genuinely complex client-side state workflows and a documented reason.

Do not store the same server entity as independently authoritative data in multiple client stores.

### ✨ Internationalization

Use the proposed i18next + react-i18next ecosystem as the shared translation engine for Next.js and React Native, subject to current version/licence/runtime verification under [FREE_ONLY_POLICY.md](FREE_ONLY_POLICY.md). Use the Next.js integration pattern supported by the selected App Router version; avoid overlapping integrations without a demonstrated need. Use `expo-localization` to read device locale preferences and native `Intl` APIs for date, number and currency formatting. Keep JSON translation resources in Git and share keys/resources across web and Android. See [Internationalization and Localization](modules/INTERNATIONALIZATION.md).

## 🏗️ 9. Realtime communication

Use NestJS WebSocket gateways with Socket.IO for two-way chat, presence, live notifications, visitor approvals and operational updates.

- Authenticate handshake and revalidate sessions.
- Authorise every room join and event server-side.
- Derive tenant/brand/property/record room names from trusted context.
- Never allow a client to join a room merely by sending its tenant or property ID.
- Persist messages and important notifications/events in PostgreSQL.
- Use an outbox/event pattern so database commits are not lost when realtime delivery fails.
- Include message/event IDs, idempotency, acknowledgement and retry semantics.
- Support reconnect and missed-event catch-up from durable records.
- Keep private complaints and direct messages private.
- Start with a simple single-instance deployment. Add a self-hosted Socket.IO adapter/broker only when multiple instances require it and after free-only review.

## 📁 10. File storage

Use a provider-neutral NestJS `StorageService` interface. Initial adapter: private local filesystem outside the web root, with persistent volume, strict permissions, generated object keys, metadata in PostgreSQL and tested backup/restore. Use temporary local staging only for processing.

A self-hosted object-storage adapter may be introduced later if scale, multi-instance deployment or availability requirements justify it. MinIO, SeaweedFS or another candidate must pass current licence, maintenance, hardware, backup and operational-cost review first. No paid cloud storage, CDN, bandwidth or metered file API is approved.

Detailed design: [FILE_STORAGE.md](FILE_STORAGE.md).

## ✨ 11. Background processing and events

Start with database transactions plus an outbox for durable events. Use background workers for notifications, scheduled reports, reminders, cleaning schedules, maintenance reminders, file cleanup and reconciliation. Jobs must be tenant-scoped, idempotent, retryable and observable. Core financial writes must not depend on successful email, push or WebSocket delivery.

Add a self-hosted queue only when workload evidence justifies it. Do not introduce a managed paid queue.

## ✨ 12. Entitlements, module configuration and permissions

Keep three independent gates:
- Subscription entitlement: what the subscribed commercial agreement permits.
- Tenant configuration: what the business/brand/property has enabled.
- User permission: what the current user may do.

Platform Super Admin sets global feature availability. Business owner configures tenant-level modules and may delegate to brand/property admins. Lower scopes cannot enable a feature disabled at a higher scope. Preserve historical data when a module is disabled. Audit changes and validate module dependencies.

## 📊 13. Reporting and analytics

Provide role-specific dashboards and business → brand → property drill-downs. Reporting queries must respect the same authorization and tenant scope as transactional screens. Start with deterministic SQL/aggregations and transparent statistical forecasts. Forecasting, anomaly detection and recommendations must show data window, assumptions and limitations; no paid AI/analytics API is required or approved.

Use read-optimised queries/materialised views only when measured performance warrants them. Do not let expensive reports starve transactional workflows.

## ✨ 14. Observability and operations

Plan structured logs with request/tenant correlation IDs and privacy filtering, health/readiness endpoints, worker failure metrics, audit events, storage capacity/integrity metrics, backup age and tested restore procedures. Never log secrets or file contents.

## 🏗️ 15. Portability, deployment and cost

Prefer open standards, portable PostgreSQL, self-hostable components, infrastructure-as-code and documented exports. Review provider limits, data location, retention, licence and total cost before adoption. No paid API, hosting plan, billable integration, metered dependency or uncertain-cost service is permitted without explicit owner approval.

See [FREE_ONLY_POLICY.md](FREE_ONLY_POLICY.md). If no safe and reliable zero-cost production path exists, document the limitation and pause deployment rather than introducing a paid service.

## 📁 16. Related documents

- [Confirmed product and architecture decisions](PRODUCT_DECISIONS.md)
- [Product requirements](PRD.md)
- [Domain data model](DATA_MODEL.md)
- [File storage architecture](FILE_STORAGE.md)
- [Security and privacy](SECURITY_PRIVACY.md)
- [Subscription model](SUBSCRIPTIONS.md)
- [Mandatory free-only technology policy](FREE_ONLY_POLICY.md)
- [Internationalization and localization](modules/INTERNATIONALIZATION.md)


## 🧭 Detailed decision and module specifications

This document is a cross-cutting summary. The authoritative detailed decisions are maintained separately under [docs/decisions/](decisions/README.md), and each product capability has its own specification under [docs/modules/](modules/README.md). Consult the [Product Decision Register](PRODUCT_DECISIONS.md) for confirmed/deferred/open status. Avoid duplicating detailed module workflows here; update the focused specification first when scope changes.
