# D05 — Complete Food and Mess Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/05-food-mess.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D05 — Complete Food and Mess Management))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope  
**Decision:** Complete configurable food/mess operations, with sub-capabilities independently enabled.

## ⏳ Alternatives considered
Basic menu only; menu plus attendance; full kitchen operations.

## ✨ Selected direction and functional requirements
Meal categories; dietary preferences; schedules; daily/weekly menus; reusable brand templates; kitchen assignments; subscriptions/entitlements; attendance; feedback; expenses; recipes; ingredients; stock; purchase orders; suppliers; food costing; wastage and analytics.

## ✨ Business rules and constraints
Menu changes retain history. Attendance checks resident entitlement. Stock movements are auditable. Purchases, consumption and wastage are distinct. Dietary details are access-limited.

## 🔐 Architecture, data and security implications
Separate menus, meal slots, recipes, ingredients, stock locations/movements, purchase orders, suppliers, meal plans, entitlements, attendance and expenses.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Stock valuation, recipe costing, barcode support and supplier onboarding. See modules/FOOD_AND_MESS.md.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
