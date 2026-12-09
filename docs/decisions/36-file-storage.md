# D36 — Provider-Neutral Hybrid File Storage

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/36-file-storage.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D36 — Provider-Neutral Hybrid File Storage))
   "🧭 Decision and alternatives"
   "✨ Functional and business requirements"
   "🔐 Security, data and implementation implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Change governance"
```

**Status:** Confirmed direction

## 🧭 Decision and alternatives
Use a StorageService abstraction, private local filesystem first, and optional self-hosted object storage later. Database BLOB storage was not selected as the default.

## ✨ Functional and business requirements
Keep files outside the public web root; store metadata/ownership in PostgreSQL; use opaque keys and authorised access. Validate uploads, prevent path traversal, use temporary staging, back up files and metadata consistently and test restore. Add object storage only when scale or multi-instance needs justify it; evaluate current licence, hardware, maintenance and operations before choosing MinIO, SeaweedFS or alternatives. No paid cloud storage or metered API is approved.

## 🔐 Security, data and implementation implications
Treat this as product direction, not proof of implementation. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use consistent rules across web, mobile, APIs, jobs and realtime. Review every dependency, hosted service and licence against docs/FREE_ONLY_POLICY.md before adoption.

## ✅ Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- No client-side-only enforcement or unapproved paid dependency.

## ⏳ Deferred / not approved
File limits, quotas, retention, malware scanning, backup RPO/RTO and object-storage product.

## 🧭 Change governance
If this decision changes, update this file first, then the decision index, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote a recommendation or open alternative to confirmed without owner approval.
