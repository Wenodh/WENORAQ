# D04 — Hierarchical Module Configuration and Entitlements

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/04-hierarchical-modules.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D04 — Hierarchical Module Configuration and Entitlements))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed  
**Decision:** Platform → business → brand → property configuration, with user permission as a separate gate.

## ⏳ Alternatives considered
Flat global switches; tenant-only switches; hierarchical overrides.

## ✨ Selected direction and functional requirements
Platform Super Admin controls global availability; business owner controls tenant enablement; delegated brand/property admins can configure allowed overrides.

## ✨ Business rules and constraints
Lower scopes cannot re-enable a parent-disabled capability. Disabling never deletes history. Dependencies must protect foundational workflows. Record actor, scope, old/new value and timestamp.

## 🔐 Architecture, data and security implications
Keep platform availability, subscription entitlement, tenant configuration and user permission distinct. Resolve effective configuration server-side and invalidate caches safely.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Module dependency graph, subscription packaging and default templates.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
