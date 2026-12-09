# D38 — Cross-Business Resident References

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/38-cross-business-resident-references.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D38 — Cross-Business Resident References))
   "🧭 Decision"
   "✨ Confirmed requirements"
   "✨ Workflow"
   "⏳ Alternatives considered"
   "🔐 Security, privacy and governance"
   "⏳ Deferred implementation details"
   "✅ Acceptance criteria"
```

**Status:** Confirmed  
**Decision area:** Resident-authorised sharing of limited accommodation references  
**Related specification:** [Resident Management, Global Identity and Cross-Business References](../modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md)

## 🧭 Decision

WENORAQ will support resident-authorised references between accommodation businesses. This is a limited factual reference workflow, not a shared blacklist or unrestricted cross-business history.

Both the resident and a new business may initiate a request. The resident must authorise each specific request, and the previous business must explicitly approve the information it is willing to share.

## ✨ Confirmed requirements

1. A resident or new business can initiate a reference request.
2. Each request requires explicit, purpose-specific resident authorisation identifying the recipient and requested information.
3. Previous-business participation is voluntary. It may decline without creating a negative inference.
4. Reference content is limited to structured factual information. Unrestricted free-text remarks, subjective behavioural assessments, owner ratings, private complaints and unverified allegations are excluded.
5. The initial structured fields may cover stay dates/duration, rent payment status, verified outstanding dues, deposit settlement, established property damage, agreement/notice compliance and checkout completion.
6. The resident can review proposed fields and dispute individual information before disclosure.
7. Disputed information must not be presented as an undisputed verified fact. Preserve the original proposal and dispute outcome in an audit trail.
8. Previous business must explicitly approve the final fields. Resident consent alone does not force disclosure.
9. Unanswered requests expire automatically and disclose nothing. Initial proposed default response deadline is 7 days; final configuration remains open.
10. A reference refusal or non-response is not evidence of misconduct and must not affect a resident score or application automatically.
11. A reference is disclosed only to the named recipient for the stated purpose, through private authenticated access with audit history.

## ✨ Workflow

Request initiation → resident authorisation → previous-business review → structured field preparation → resident review/dispute → previous-business resolution and approval → limited disclosure → expiry/audit.

A pending or disputed reference must not block a resident's accommodation application.

## ⏳ Alternatives considered

- Fully private history with no references — not selected.
- Shared verified history visible to all businesses — rejected in favour of narrow purpose-specific disclosure.
- Unrestricted comments/internal remarks — rejected.
- Automatic reference generation/disclosure — rejected.
- Treat silence as approval — rejected.
- Mandatory previous-business response — rejected.
- Treat decline or missing reference as negative — rejected.
- Allow dispute only after disclosure — rejected; resident review must occur before disclosure.

## 🔐 Security, privacy and governance

- No global blacklist, risk score or behavioural ranking.
- No global business-admin search of resident stay history.
- Do not disclose that a resident stayed at another business before the authorised request flow.
- Use field-level provenance, evidence references, as-of dates and approval identity.
- Preserve resident disputes and previous-business responses.
- Enforce recipient, purpose, field and time boundaries.
- Audit request, consent, review, dispute, approval, disclosure, access, expiry and revocation.
- Apply tenant isolation to source records; a reference service is a narrow disclosure boundary, not a general cross-tenant query path.
- Define downstream retention and deletion before launch.

## ⏳ Deferred implementation details

- Exact response deadline semantics and reminder schedule (7 days is the proposed default).
- Exact field definitions and evidence standards for damage and agreement compliance.
- Dispute review SLA and escalation.
- Reference access expiry and recipient retention.
- Consent wording/versioning and withdrawal effects after disclosure.
- Retention schedule for request, reference and audit records.
- What happens when a previous business is closed or has lost access to WENORAQ.

## ✅ Acceptance criteria

- Both resident and new business can initiate.
- Every request requires resident authorisation.
- Previous business can decline voluntarily.
- Only approved structured fields are disclosed.
- Resident can dispute before disclosure.
- Unresolved disputed fields are labelled and not represented as undisputed.
- Non-response expires the request without disclosure.
- Decline/non-response does not produce a negative inference.
- Recipient access is private, purpose-limited, time-bound and audited.
