# D27 — Hybrid Tenant Data Isolation

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/27-tenant-isolation.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D27 — Hybrid Tenant Data Isolation))
   "🧭 Decision and alternatives"
   "✨ Functional and business requirements"
   "🔐 Security, data and implementation implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Change governance"
```

**Status:** Confirmed direction

## 🧭 Decision and alternatives
Shared PostgreSQL database by default, with optional dedicated database placement for selected tenants.

## ✨ Functional and business requirements
Use a protected tenant registry for placement. Shared rows are tenant-scoped with RLS, transaction-local context and composite constraints. Never trust client tenant IDs. Dedicated databases retain the same authorization rules. Migrations, backup/restore, export and tenant moves must support both placements. Test cross-tenant APIs, GraphQL, files, search, jobs and realtime.

## 🔐 Security, data and implementation implications
Implement this as a documented product requirement, not as proof that the feature exists. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use the same rules across web, mobile, APIs, background jobs and realtime paths where applicable. Do not introduce a paid or metered dependency; follow docs/FREE_ONLY_POLICY.md.

## ✅ Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- UI and backend enforcement agree; client-side hiding is never the only control.

## ⏳ Deferred / not approved
Routing implementation, migration automation, eligibility thresholds and production topology.

## 🧭 Change governance
If this decision changes, update this file first, then docs/decisions/README.md, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote an open alternative or recommendation to confirmed without owner approval.
