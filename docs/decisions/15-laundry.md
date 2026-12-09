# D15 — Complete Laundry Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/15-laundry.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D15 — Complete Laundry Management))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope; optional per property  
**Decision:** Advanced laundry operations: resident requests, collection/processing/delivery, item tracking, subscriptions, pricing, billing, vendors, equipment, batches, claims, inventory, productivity and analytics.

## ⏳ Alternatives considered
No laundry; basic requests; full laundry operation.

## ✨ Selected direction and functional requirements
Enable independently per brand/property. Track item custody and processing. Link pricing to finance without duplicating payment truth. Claims require evidence and resolution.

## ✨ Business rules and constraints
In-house and vendor processing supported. Loss/damage claims audited. Equipment links to maintenance.

## 🔐 Architecture, data and security implications
Model service plan, order, item, batch, custody event, vendor, price rule, claim and billing reference.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Barcode tagging, pricing details, vendor portal and equipment integration.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
