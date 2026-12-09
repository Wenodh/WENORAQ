# D02 — Multi-Level User Access Scope

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/02-user-access-scope.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D02 — Multi-Level User Access Scope))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed  
**Decision:** Users can be assigned at business, brand and property scope; one user may have multiple scoped assignments.

## ⏳ Alternatives considered
Single-property users; tenant-wide access only; flexible multi-level assignments.

## ✨ Selected direction and functional requirements
Allow business-wide, brand-wide and property-specific assignments. A user may access multiple properties and hold different roles at different scopes.

## ✨ Business rules and constraints
Revoking one assignment must not revoke unrelated assignments. Scope inheritance must be explicit; narrower scope must not silently grant wider access. Temporary assignments need expiry/audit.

## 🔐 Architecture, data and security implications
Separate identity, tenant membership, scoped assignments, role and permission. Every request checks tenant and resource scope server-side.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Exact inheritance precedence, temporary access defaults and invitation workflow.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
