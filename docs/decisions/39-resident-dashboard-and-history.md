# D39 — Unified Resident Dashboard and History

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/39-resident-dashboard-and-history.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D39 — Unified Resident Dashboard and History))
   "🧭 Decision"
   "✨ Confirmed requirements"
   "⏳ Alternatives considered"
   "🔐 Security and privacy requirements"
   "⏳ Deferred implementation details"
   "✅ Acceptance criteria"
```

**Status:** Confirmed  
**Decision area:** Resident access to own accommodation history across WENORAQ businesses  
**Related specification:** [Resident Management, Global Identity and Cross-Business References](../modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md)

## 🧭 Decision

A resident with a global WENORAQ account will see a unified dashboard containing their own current and previous WENORAQ accommodation stays, separated by business and property.

## ✨ Confirmed requirements

- Show the resident's own current and previous stays automatically.
- Provide access to permitted resident-owned invoices, receipts, agreements, deposit settlement details and stay information.
- Clearly identify the business and property associated with each stay.
- Former stays are read-only for ordinary historical operations.
- Corrections to historical records use an auditable correction workflow.
- Do not expose internal staff notes, private owner remarks, other residents' information, private incident investigations or another business's operational records.
- The resident's global identity does not give any business access to another business's records.
- Access remains subject to lawful retention, document lifecycle and applicable disclosure restrictions.

## ⏳ Alternatives considered

- Current property only — not selected; would make the global account less useful and impede access to residents' own historical records.
- Resident-controlled history toggle — not selected; the selected behaviour is automatic unified history.
- Business-wide shared history — rejected; history is resident-visible, not cross-business-admin-visible.

## 🔐 Security and privacy requirements

- Resolve each stay under its owning tenant and enforce authorisation on every read.
- The resident may access only records linked to their verified global identity/account and valid resident association.
- Do not query or expose another tenant's internal notes or records.
- Apply record-category retention and deletion rules.
- Audit sensitive document access and historical corrections.
- Do not assume an account is active merely because a resident has a stay, or vice versa.

## ⏳ Deferred implementation details

- Exact portal presentation, filtering and pagination.
- Which document categories remain downloadable after checkout.
- Record-specific retention and deletion periods.
- Historical correction and grievance process.
- Access behaviour after account closure or legal restrictions.

## ✅ Acceptance criteria

- A resident can see their own permitted current and previous stays in one account.
- Stays are separated by business/property.
- Historical data is read-only except through authorised correction.
- No business can use the resident dashboard feature to view another business's private records.
- Retention and document access controls are enforced.
