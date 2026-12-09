# D17 — Complete Resident Community and Engagement

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/17-resident-community.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D17 — Complete Resident Community and Engagement))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed scope  
**Decision:** Noticeboard, announcements, events, polls, posts, shared activities, lost & found, roommate preferences, profiles, groups, marketplace, moderation and analytics.

## ⏳ Alternatives considered
Basic engagement; community posts and roommate features; complete community.

## ✨ Selected direction and functional requirements
Community is configurable. Resident profile visibility is controlled. Marketplace listings have moderation/report/expiry. Groups have membership and moderators.

## ✨ Business rules and constraints
Do not expose contact details by default. Roommate preferences are privacy-limited. Marketplace policy, dispute handling and prohibited listings require operator rules. No marketplace payments/escrow approved.

## 🔐 Architecture, data and security implications
Separate post, comment, reaction, event, poll, group, membership, listing, report and moderation action.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Marketplace categories, transaction handling, profile fields and retention.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
