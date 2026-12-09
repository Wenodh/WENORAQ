# D09 — Complete Billing and Financial Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/09-finance.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D09 — Complete Billing and Financial Management))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope  
**Decision:** Complete operational finance; not statutory accounting/GST filing initially.

## ⏳ Alternatives considered
Rent collection only; billing plus expenses; complete operational finance.

## ✨ Selected direction and functional requirements
Rent and daily/weekly stays, advances, proration, deposits, deductions/refunds, add-on charges, invoices/receipts, cash/UPI/bank/card/manual entries, expenses, suppliers, budgets, cashflow, reminders, reconciliation and reports. Manual payment references initially; no resident payment gateway required.

## ✨ Business rules and constraints
Store money as integer paise. Separate charges, invoices, payments, refunds, deposits and expenses. Support partial payments, allocations, idempotency and immutable/audited correction history.

## 🔐 Architecture, data and security implications
Financial ledger-style records link to resident lifecycle; do not mix resident payments with WENORAQ SaaS subscription billing.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
GST/statutory accounting, tax filing, bank integrations, gateway and automated reconciliation.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
