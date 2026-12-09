# D11 — Complete Maintenance Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/11-maintenance.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D11 — Complete Maintenance Management))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope  
**Decision:** Reactive requests plus preventive maintenance, asset service history, spare parts, vendors, SLAs and analytics.

## ⏳ Alternatives considered
Ticketing only; tickets plus schedules; complete maintenance.

## ✨ Selected direction and functional requirements
Request → triage → assignment → work → parts/vendor → completion → verification → closure. Track notes/photos, labour, parts, costs, priority, response/completion targets and recurring schedules.

## ✨ Business rules and constraints
Requests link to location and optionally asset/resident. Status changes, costs, verification and escalations are auditable. Attachments are private.

## 🔐 Architecture, data and security implications
Separate request, status event, assignment, work log, asset service event, part usage, vendor engagement, expense and SLA policy.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
SLA defaults, emergency escalation, vendor portal and spare-parts valuation.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
