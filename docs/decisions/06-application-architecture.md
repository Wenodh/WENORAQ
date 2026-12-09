# Decision 06 — Application Architecture and Technology Direction

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/06-application-architecture.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 06 — Application Architecture and Technology Direction))
   "✨ Selected shape"
   "🏗️ Technology direction"
   "✨ Backend boundaries"
   "✨ Web and Android"
   "🗄️ Database"
   "✨ State management"
   "✅ Free-only acceptance gate"
   "⏳ Open"
```

**Status:** Confirmed direction; all dependencies remain subject to free-only and licence review.

## ✨ Selected shape
A modular monolith for the backend, with a responsive web application and one shared Android application using common backend APIs. Avoid premature microservices and duplicated business rules.

## 🏗️ Technology direction
| Area | Direction |
|---|---|
| Web | Next.js, React and TypeScript |
| Backend | Separate NestJS modular monolith |
| Android | React Native + Expo + TypeScript |
| Database | PostgreSQL |
| ORM | Prisma candidate; re-check licence, features and terms before adoption |
| API | REST + GraphQL hybrid, sharing domain services |
| API contract | OpenAPI for REST; documented GraphQL schema where used |
| Realtime | NestJS WebSocket gateways with Socket.IO |
| UI | Tailwind CSS, shadcn/ui and WENORAQ-specific accessible components |
| Server state | TanStack Query |
| Lightweight client state | Zustand |
| Complex client workflows | Redux Toolkit only where justified |
| Authentication | Custom NestJS authentication module |
| File storage | Provider-neutral StorageService; private local filesystem first |

These are selected directions, not a statement that the dependencies are installed, production-ready or all approved for use. The free-only policy is a hard gate.

## ✨ Backend boundaries
Organise modules around business capabilities (resident lifecycle, finance, food, workforce, maintenance, etc.). Controllers and transport adapters call application/domain services; domain rules must not be duplicated in web/mobile clients.

Use transactions for occupancy and financial invariants. Background work must be tenant-scoped, idempotent and retryable. Keep module contracts explicit to avoid a tightly coupled monolith.

## ✨ Web and Android
Web is the primary management experience. A single shared Android application serves residents and operational users as permitted by role and property configuration. Both use the same backend authorisation and business rules.

## 🗄️ Database
PostgreSQL is selected. Tenant isolation and shared/dedicated deployment options are detailed in [Decision 05](05-tenant-isolation-and-deployment.md). Money is stored as integer paise. Property timezone is explicit; India default is Asia/Kolkata.

## ✨ State management
Server state belongs in TanStack Query. Zustand is for small client-only state. Redux Toolkit is not prohibited, but should be used only where complex client workflow/state warrants it. Avoid storing duplicate server state in multiple libraries.

## ✅ Free-only acceptance gate
Before adding a package or service, inspect exact licence, version, maintenance, transitive dependencies, telemetry, hosted-service terms, quotas, charge triggers and self-hosting requirements. No paid/usage-billed option without explicit policy revision.

## ⏳ Open
Exact module boundaries, deployment topology, CI/build tooling, package versions, monorepo layout, observability stack and production resource sizing remain to be validated.

## ✨ Related
[Free-only policy](../FREE_ONLY_POLICY.md) · [Architecture](../ARCHITECTURE.md) · [Roadmap](../ROADMAP.md)
