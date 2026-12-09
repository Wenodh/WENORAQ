# WENORAQ — Documentation Consistency Audit

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/DOCUMENTATION_AUDIT.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Documentation Consistency Audit))
   "🧭 Scope reviewed"
   "✨ Corrections applied"
   "🧭 Findings still requiring product or engineering decisions"
   "✨ Implementation readiness gaps"
   "✨ Review rule"
```

**Status:** Findings and remediation plan. This is a documentation review, not an application security audit, legal review or implementation verification.

## 🧭 Scope reviewed

Repository entry points and cross-cutting product/technical specifications, the D01–D39 decision index, resident identity module, D06 language decision, free-only policy and operational-readiness documentation.

## ✨ Additional specifications created

Added ten in-depth operational and engineering documents:
1. Data import, migration and portability.
2. Backup, restore and disaster recovery.
3. Audit trails and activity history.
4. Customer lifecycle and customer success.
5. Operational workflows and exception handling.
6. Testing and quality strategy.
7. Observability and incident management.
8. Accessibility, connectivity and offline behaviour.
9. Release, deployment and change management.
10. SaaS operations, limits and governance.

These documents define requirements and acceptance criteria. They do not indicate that any operational capability has been implemented.

## ✨ Corrections applied

9. Replaced eight overlapping legacy decision summaries with explicit non-authoritative compatibility notices. The D01–D39 index is the single source of truth; the alias table maps old paths to canonical records.
10. Corrected the README development command code fence.
11. Updated agent instructions to prohibit treating legacy aliases or filename numbering as authority and to require conflict resolution through the canonical decision record.

1. Reaffirmed the current free-only constraint. No ₹5,000/month infrastructure allowance or paid-service exception is approved.
2. Added a dedicated internationalization specification for the confirmed D06 language model and proposed i18next-based implementation.
3. Added global resident identity and tenant-scoped profile boundaries to the conceptual data model.
4. Added internationalization, translation resources and locale preference boundaries to architecture and security guidance.
5. Updated product and roadmap navigation and language delivery references.
6. Corrected the agent guide's stale D01–D36 reference to D01–D39 and duplicated step numbering.
7. Added cross-links from D06 and D08 to their detailed specifications.
8. Clarified that tenant domains are branding/routing contexts and do not establish resident identity or authorisation.

## 🧭 Findings still requiring product or engineering decisions

- Final MVP feature cut and release sequence.
- Final role/permission matrix and module dependency graph.
- Subscription prices, billable capacity formula, trial duration/eligibility and grace-period length.
- Zero-cost production hosting, database, durable storage, backup and restore topology. A free tier must not be assumed permanent or production-safe.
- OTP, email and push delivery design that operates within the free-only constraint.
- API versioning, GraphQL launch scope, rate limits and realtime scale-out.
- File quotas, retention periods, malware-scanning approach, backup RPO/RTO and object-storage decision.
- Custom-domain DNS and HTTPS automation under the selected zero-cost deployment model.
- Resident registration fields and lawful purposes; identity recovery and duplicate merge governance; reference SLA, access expiry, correction and withdrawal semantics; category-specific retention.
- Translation review ownership, release completeness thresholds, PDF font support and future RTL support.
- Legal review of privacy notices, Aadhaar handling, retention, customer contracts and data processing before production.
- Domain, trademark and app-store name availability.
- Import templates, data mapping, row/file limits and migration cutover procedure.
- Backup topology, protected-copy location, restore drill cadence and approved RPO/RTO.
- Audit event catalogue, sensitive before/after policy and category-specific retention.
- Customer activation definition, onboarding ownership, support channels and cancellation/export process.
- Offline workflows by role, cache expiry, local encryption and conflict-resolution policy.
- Accessibility target/audit approach, browser/device matrix and release gates.
- Monitoring stack, alert ownership, incident severity and customer communication commitments.
- Entitlement dimensions, quotas, fair-use controls and usage-metering semantics.
- CI quality gates, migration strategy, deployment environments and rollback/forward-fix authority.

## 🧹 Documentation governance remediation

The earlier audit identified overlapping decision-summary files whose numbering and subjects could be mistaken for canonical decisions. This is now addressed without silently deleting history:
- Canonical decision records remain the 39 files linked in [decisions/README.md](decisions/README.md).
- Eight older paths now contain short supersession notices and links to the correct canonical records.
- Their former content remains recoverable from Git history; it is not an active specification.
- New references must link directly to canonical Dxx records.
- Do not create new legacy aliases or duplicate decision documents.

The README code-fence typo is corrected. Agent instructions now state the canonical-source rule explicitly.

## ✨ Implementation readiness gaps

Documentation is not proof of implementation. Before production, validate package licences/versions, complete database relationships and migrations, define API contracts, implement tenant isolation and negative tests, test backup restoration, and run relevant lint/typecheck/test/build pipelines.

## ✨ Review rule

When a finding is resolved, update its authoritative decision or module specification first, then the decision register and dependent documents. Preserve Confirmed, Proposed, Deferred, Open and Not implemented statuses. Do not promote an implementation recommendation to a product decision without explicit owner approval.
