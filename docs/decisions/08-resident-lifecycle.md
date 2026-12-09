# D08 — Complete Resident Onboarding and Lifecycle

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/08-resident-lifecycle.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D08 — Complete Resident Onboarding and Lifecycle))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Related decisions and specification"
   "🧭 Governance"
```

**Status:** Confirmed scope  
**Decision:** Enquiry → application → booking → check-in → active resident → transfer/renewal → checkout → former resident.

## ⏳ Alternatives considered
Basic check-in/check-out; booking plus stay; full lifecycle.

## ✨ Selected direction and functional requirements
Support group bookings, walk-ins, contacts, documents, status/agreement history, roommate assignment, deposits/refunds, cross-property bed transfer, checklists and institutional bookings.

## ✨ Business rules and constraints
Prevent overlapping bed assignments. Transfers preserve previous assignments. Checkout preserves financial and occupancy history. Deposits and refunds link to auditable finance records.

## 🔐 Architecture, data and security implications
Separate application, booking, stay, occupancy assignment, bed, agreement, document metadata, deposit and lifecycle events.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Exact application stages, documents, e-signature and retention schedule.

## 🧭 Related decisions and specification
Global resident identity, optional resident accounts, duplicate identity linking and cross-business resident references are detailed in [D37](37-global-resident-identity-and-onboarding.md), [D38](38-cross-business-resident-references.md) and [D39](39-resident-dashboard-and-history.md), with the consolidated [Resident Management and Identity specification](../modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md).

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
