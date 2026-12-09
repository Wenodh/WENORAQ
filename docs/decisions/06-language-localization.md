# D06 — Language and Localization

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/06-language-localization.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D06 — Language and Localization))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "🧭 Proposed technical implementation (not a new product decision)"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed  
**Decision:** Each user independently chooses a preferred language from languages enabled by platform and tenant configuration.

## ⏳ Alternatives considered
Property-forced language; automatic device language only; individual preference.

## ✨ Selected direction and functional requirements
Platform defines supported languages. Tenant/brand/property selects available languages and defaults. Initial priorities: English, Telugu, Hindi; later Tamil, Kannada, Malayalam. Optional device detection with manual override.

## ✨ Business rules and constraints
Unicode support, locale-aware dates/numbers/currency. User-generated content stays in original language; do not auto-translate names, addresses or complaints. Missing translations fall back predictably.

## 🔐 Architecture, data and security implications
Use centrally managed translation keys/resources; store timestamps consistently and format at presentation boundaries.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## 🧭 Proposed technical implementation (not a new product decision)
The recommended implementation direction is i18next + react-i18next shared across Next.js and React Native, device locale detection via Expo localization, native Intl formatting and JSON translation resources in Git. Lingui, next-intl, FormatJS and i18n-js remain alternatives; do not install multiple translation engines. Package versions, licences, runtime compatibility, translation review ownership, rollout dates, PDF font support and any future RTL scope remain subject to validation. See [Internationalization and Localization](../modules/INTERNATIONALIZATION.md).

## ⏳ Deferred / not approved
Translation workflow ownership, RTL support and rollout dates.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
