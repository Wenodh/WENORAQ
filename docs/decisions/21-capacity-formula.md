# D21 — Bed-Capacity Billing Formula

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/21-capacity-formula.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D21 — Bed-Capacity Billing Formula))
   "🧭 Decision and alternatives"
   "✨ Functional and business requirements"
   "🔐 Security, data and implementation implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Change governance"
```

**Status:** Deferred — no option selected

## 🧭 Decision and alternatives
All four alternatives remain open: registered capacity (all registered beds), active capacity (beds meeting a future active definition), occupied beds only, and maximum monthly capacity (highest active count during the month).

## ✨ Functional and business requirements
The user explicitly asked to preserve every option and decide pricing later. Store operational bed states and dated capacity snapshots separately from subscription invoices. Do not infer billable capacity from occupancy. Preserve changes so a future formula can be audited. The treatment of maintenance blocks, temporary closures, new/removed beds and proration is not decided.

## 🔐 Security, data and implementation implications
Implement this as a documented product requirement, not as proof that the feature exists. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use the same rules across web, mobile, APIs, background jobs and realtime paths where applicable. Do not introduce a paid or metered dependency; follow docs/FREE_ONLY_POLICY.md.

## ✅ Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- UI and backend enforcement agree; client-side hiding is never the only control.

## ⏳ Deferred / not approved
Active/inactive definitions, monthly measurement window and final formula.

## 🧭 Change governance
If this decision changes, update this file first, then docs/decisions/README.md, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote an open alternative or recommendation to confirmed without owner approval.
