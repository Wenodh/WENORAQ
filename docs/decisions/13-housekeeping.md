# D13 — Complete Housekeeping Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/13-housekeeping.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D13 — Complete Housekeeping Management))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope  
**Decision:** Recurring cleaning, assignments, checklists, supervisor verification, consumables, deep cleaning, hygiene inspections, complaints and analytics.

## ⏳ Alternatives considered
Task checklist only; scheduled cleaning; complete housekeeping.

## ✨ Selected direction and functional requirements
Cover rooms, bathrooms, kitchens, corridors, terraces and gym. Configure frequency, team, checklists, completion evidence and supervisor verification.

## ✨ Business rules and constraints
Overdue/failed work can escalate. Consumables can link to inventory/expenses. Complaint-linked tasks must not expose resident details to unauthorised staff.

## 🔐 Architecture, data and security implications
Model cleaning plan, recurring schedule, task instance, checklist, evidence, inspection and consumable usage.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Hygiene scoring, templates, consumable costing and incentive metrics.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
