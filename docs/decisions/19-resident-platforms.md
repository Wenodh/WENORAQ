# D19 — Resident Web Portal and Android App

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/19-resident-platforms.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D19 — Resident Web Portal and Android App))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed  
**Decision:** Residents access WENORAQ through both a responsive web portal and dedicated Android app.

## ⏳ Alternatives considered
Web only; Android only; both.

## ✨ Selected direction and functional requirements
Management primarily uses responsive web dashboard. Residents use mobile web or Android with one account and shared backend/business rules.

## ✨ Business rules and constraints
Android is an additional client, not a separate product/database. Build/stabilise web workflows and APIs first, then Android.

## 🔐 Architecture, data and security implications
Next.js web and React Native Android use the same NestJS APIs and server-side authorization.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Android release date, offline mode, app-store publication and exact feature parity.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
