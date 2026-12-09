# D14 — Complete Visitor and Access Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/14-visitor-access.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D14 — Complete Visitor and Access Management))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope  
**Decision:** Visitor registration, approvals, visiting hours, overnight requests, optional QR passes, deliveries, restrictions, emergency lists and reports.

## ⏳ Alternatives considered
Manual visitor register; register plus approvals; complete visitor management.

## ✨ Selected direction and functional requirements
Property policies are configurable. Manual reception entry is initial approach. QR passes are optional; physical locks/biometrics are later integrations.

## ✨ Business rules and constraints
Record host, purpose, approval, arrival/departure and policy-relevant details. Minimise visitor data. Revoked/expired passes cannot be used. Restrict emergency lists and logs.

## 🔐 Architecture, data and security implications
Separate visitor, visit, approval, pass and delivery records; define purpose and retention.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
ID verification rules, QR format, hardware integrations and retention.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
