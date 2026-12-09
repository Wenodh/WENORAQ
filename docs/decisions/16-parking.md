# D16 — Complete Parking and Vehicle Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/16-parking.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D16 — Complete Parking and Vehicle Management))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope; optional per property  
**Decision:** Parking inventory, vehicles, allocations, visitor parking, pricing, reservations, EV charging, violations, access records, staff vehicles and analytics.

## ⏳ Alternatives considered
No parking; basic slot allocation; complete parking.

## ✨ Selected direction and functional requirements
Support bike, scooter, car, bicycle and EV. Prevent overlapping reservations. Link charges to finance. EV/access integrations optional.

## ✨ Business rules and constraints
Property-specific inventory and policies. Record violation reason, actor, status and resolution. Module may be disabled where no parking exists.

## 🔐 Architecture, data and security implications
Model zones/slots, vehicles, associations, allocations, reservations, charges, violations and optional charging sessions.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
EV billing, number-plate recognition, gate integrations and policy templates.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
