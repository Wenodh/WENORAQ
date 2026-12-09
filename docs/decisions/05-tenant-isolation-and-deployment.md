# Decision 05 — Tenant Isolation and Deployment Model

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/05-tenant-isolation-and-deployment.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 05 — Tenant Isolation and Deployment Model))
   "🧭 Decision"
   "✨ Shared mode requirements"
   "✨ Dedicated mode requirements"
   "✨ Non-negotiable controls"
   "✨ Launch boundary"
   "⏳ Open"
   "✨ Related specifications"
```

**Status:** Confirmed direction — hybrid isolation

## 🧭 Decision
Shared PostgreSQL is the default for most businesses. A dedicated database may be assigned to a tenant when justified by isolation, compliance, performance or operational needs. The application must support both without changing the product's domain model or APIs.

## ✨ Shared mode requirements
- Tenant-scoped records and mandatory tenant context.
- PostgreSQL Row-Level Security (RLS) for applicable tables.
- Transaction-local tenant context set by trusted server code.
- Composite tenant-aware unique constraints and foreign keys.
- Tenant-scoped indexes and queries.
- Negative tests proving Tenant A cannot read, mutate, export or infer Tenant B data.
- Tenant-aware backup, restore, migration and support procedures.

## ✨ Dedicated mode requirements
- A trusted tenant registry maps tenant IDs to database connection/configuration references.
- Credentials remain server-side and are never exposed to clients or logs.
- Database routing occurs only after trusted authentication/tenant resolution.
- The same schema versioning, domain services, authorisation rules and API contracts apply.
- Tenant migration between shared and dedicated modes must be tested, resumable and auditable.

## ✨ Non-negotiable controls
Tenant ID supplied by the browser/mobile app is not authority. Validate membership and resource scope on every request. Apply the same checks to REST, GraphQL, WebSockets, scheduled jobs, exports, file storage, analytics and support access.

## ✨ Launch boundary
Hybrid capability is an architectural direction, not a requirement to operate dedicated databases at launch. Start with the simplest secure mode that can be operated and backed up reliably.

## ⏳ Open
Tenant placement criteria, registry implementation, connection pooling, database-per-tenant cost/operations, migration tooling and zero-cost production topology remain open.

## ✨ Related specifications
[Architecture](../ARCHITECTURE.md) · [Data model](../DATA_MODEL.md) · [Security](../SECURITY_PRIVACY.md) · [Free-only policy](../FREE_ONLY_POLICY.md)
