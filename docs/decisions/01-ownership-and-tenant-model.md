# Decision 01 — Business, Brand and Property Ownership

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/01-ownership-and-tenant-model.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 01 — Business, Brand and Property Ownership))
   "🧭 Decision"
   "✨ Why"
   "✨ Domain rules"
   "✨ Required capabilities"
   "🔐 Security and integrity"
   "✨ Not decided here"
   "✨ Related specifications"
```

**Status:** Confirmed

## 🧭 Decision
The business (tenant) is the customer account, subscription boundary and primary data-isolation boundary. A business may own multiple brands; each brand may operate multiple properties.

```text
Platform
└── Business / Tenant
    ├── Brand A
    │   ├── Property A1
    │   └── Property A2
    └── Brand B
        ├── Property B1
        └── Property B2
```

## ✨ Why
Operators may run distinct accommodation brands while sharing ownership, finance, staff, administration and subscription. Making a brand or property the tenant would fragment the operator's view and complicate consolidated reporting.

## ✨ Domain rules
- Every tenant-owned brand belongs to exactly one business.
- Every property belongs to exactly one brand; business ownership is derived through that brand.
- A tenant may have no brands during onboarding, but operational properties must have a valid ownership chain.
- Tenant is the billing and data isolation boundary; brand and property are organisational scopes.
- Do not duplicate a tenant record per brand.
- Cross-brand actions require explicit business-level scope and permission.
- Tenant context is derived server-side from authenticated membership and trusted host/domain routing, never accepted as authority from a request body.

## ✨ Required capabilities
- Business-wide consolidated view and reports.
- Brand-specific settings and reusable templates.
- Property-level operations and configuration.
- Tenant-wide staff/user directory with scoped assignments.
- Brand/property transfers and lifecycle changes with audit history.
- Custom domain routing without weakening tenant resolution.

## 🔐 Security and integrity
Use tenant-aware foreign keys/constraints. Every query, background job, file operation, realtime room, report and export must apply tenant scope. Brand/property IDs are selectors, not proof of access. Add negative tests for cross-tenant and cross-brand access.

## ✨ Not decided here
Legal ownership structures, franchise relationships, cross-tenant shared operators, property ownership transfers and dedicated database eligibility require separate discovery.

## ✨ Related specifications
[Data model](../DATA_MODEL.md) · [Architecture](../ARCHITECTURE.md) · [White label](../WHITE_LABEL.md) · [Subscription](../SUBSCRIPTIONS.md)
