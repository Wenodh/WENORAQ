# D20 — WENORAQ Subscription Pricing Model

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/20-pricing-model.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D20 — WENORAQ Subscription Pricing Model))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Deferred; per-bed is preferred only  
**Decision:** All models remain open: per bed, per property, hybrid base plus capacity/property, and tier-based plans.

## ⏳ Alternatives considered
Per-bed; per-property; hybrid; tier-based.

## ✨ Selected direction and functional requirements
Per-bed at business level was the preferred direction discussed, but user explicitly said pricing is to be decided later and all options must be remembered. Treat as hypothesis, not final approval.

## ✨ Business rules and constraints
Do not publish prices or implement billing based on an unapproved model. Historical illustrative prices are not approved. Entitlements remain separate from pricing.

## 🔐 Architecture, data and security implications
Keep commercial model configurable and avoid hard-coding pricing formula.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Final model, rupee amounts, billing frequency, taxes, discounts, minimum fee and packaging.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
