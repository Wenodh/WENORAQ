# D01 — Business, Brand and Property Ownership

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/01-business-ownership.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D01 — Business, Brand and Property Ownership))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed  
**Decision:** One tenant/business owns multiple brands; each brand owns multiple properties.

## ⏳ Alternatives considered
Flat property accounts; one-brand tenants; business → brand → property.

## ✨ Selected direction and functional requirements
Tenant is the subscription and isolation boundary. Support business-wide reporting, brand-level configuration and property operations. Example: one business, Brand A with A1/A2 and Brand B with B1/B2.

## ✨ Business rules and constraints
A brand/property is not a tenant by default. Property-to-brand relationships must remain within the same tenant. Transfers between brands are explicit, validated and audited. Tenant export/lifecycle covers all included brands and properties.

## 🔐 Architecture, data and security implications
Model Tenant, Brand and Property separately with tenant-aware foreign keys and constraints. Resolve tenant context server-side; never trust client-supplied tenant IDs.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Legal entities, franchise relationships, property transfer workflow and domain naming.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
