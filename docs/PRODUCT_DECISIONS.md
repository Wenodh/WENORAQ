# WENORAQ — Product Decision Register

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/PRODUCT_DECISIONS.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Product Decision Register))
   "🧭 Status conventions"
   "🧭 Decisions D01–D39"
   "🔐 Resident identity and history"
   "🧭 Commercial decisions deliberately deferred"
   "🌐 Language implementation direction"
   "⏳ Other open work"
   "🧭 Governance"
```

**Purpose:** Concise status index. The chronological, detailed decision source of truth is [docs/decisions/](decisions/README.md). Functional module specifications are in [docs/modules/](modules/README.md).

## 🧭 Status conventions
- **Confirmed:** explicitly selected by the product owner.
- **Confirmed scope:** desired capability scope selected; not necessarily MVP or implemented.
- **Confirmed direction:** architecture/product direction selected; detailed implementation choices may remain open.
- **Deferred:** no option selected or commercial parameters postponed.
- **Proposed/Open:** recommendation or discovery item not approved.

## 🧭 Decisions D01–D39
See the [complete decision index](decisions/README.md) for all 39 individual documents, alternatives, rules, technical implications and deferred items.

### 🔐 Resident identity and history
- **D37 — Global resident identity and onboarding:** one global resident identity; WENORAQ-generated ID; Aadhaar not mandatory; mobile required at registration but verification can wait until activation; account optional; duplicate linking requires verification; admin invitation and self-registration. Authentication methods follow D32/D33: Supabase Auth email/password and configured OAuth; password + OTP remains the resident activation, recovery and selected sensitive-action direction under D37.
- **D38 — Cross-business resident references:** resident-authorised, requestable by resident or new business; structured factual fields only; resident pre-disclosure disputes; previous business participation voluntary; unanswered requests expire without disclosure.
- **D39 — Unified resident dashboard:** resident sees their own current and previous stays and permitted documents across businesses; records remain separated by business; businesses cannot see each other's private records.

See [Resident Management, Global Identity and Cross-Business References](modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md) for detailed workflows, data boundaries, security, retention, acceptance criteria and open implementation questions.

## 🧭 Commercial decisions deliberately deferred
- Pricing model alternatives: per bed, per property, hybrid, tier-based. Per-bed was a preferred direction, not final approval.
- Billable capacity alternatives: registered beds, active beds, occupied beds, maximum monthly capacity.
- Trial eligibility: once per business, once per brand, once per property, platform-admin controlled.
- Actual prices, trial duration, trial limits, billing frequency, proration, upgrades/downgrades, cancellation timing, tax treatment and payment gateway/provider.

See [D20 pricing model](decisions/20-pricing-model.md), [D21 capacity formula](decisions/21-capacity-formula.md), [D25 trial eligibility](decisions/25-trial-eligibility.md) and [SUBSCRIPTIONS.md](SUBSCRIPTIONS.md). Earlier illustrative prices are not approved.

## 🌐 Language implementation direction
- D06 confirms individual user language preference under platform/business/brand/property language configuration. The proposed i18next-based technical direction is documented in [Internationalization and Localization](modules/INTERNATIONALIZATION.md); it is not yet an installed dependency or completed translation set.

## ⏳ Other open work
- MVP scope cuts and delivery sequence.
- Detailed role/permission matrix and module dependency graph.
- Zero-cost production hosting, backups, storage hardware and deployment topology.
- Email/push provider and delivery architecture; Google OAuth credentials and any additional OAuth provider credentials.
- API versioning, rate limits, GraphQL launch scope and realtime scale-out.
- File limits, quotas, retention, malware scanning and recovery objectives.
- Legal review, privacy notices, customer contracts and retention schedules.
- Final resident-registration fields and purposes; OTP/invitation limits; reference SLA/access expiry; category-specific retention periods; identity merge and grievance procedures.
- Domain, trademark and app-store availability.
- KPI formulas, moderation policy and marketplace operating rules.

## 🛠️ Operational and engineering standards

The following documents define proposed cross-cutting requirements; they do not create new product approvals or imply implementation:
- [Data import, migration and portability](DATA_IMPORT_MIGRATION.md)
- [Backup, restore and disaster recovery](BACKUP_DISASTER_RECOVERY.md)
- [Audit trails and activity history](AUDIT_ACTIVITY_LOGGING.md)
- [Customer lifecycle and success](CUSTOMER_LIFECYCLE.md)
- [Operational workflows and exception handling](OPERATIONAL_WORKFLOWS.md)
- [Testing and quality strategy](TESTING_QUALITY_STRATEGY.md)
- [Observability and incident management](OBSERVABILITY_INCIDENTS.md)
- [Accessibility and offline behaviour](ACCESSIBILITY_OFFLINE.md)
- [Release, deployment and change management](RELEASE_DEPLOYMENT.md)
- [SaaS operations, limits and governance](SAAS_OPERATIONS.md)

## 🧭 Governance
Update the detailed Dxx record first, then this register and affected PRD, architecture, data model, security/privacy, roadmap and subscription documents. Recommendations and unanswered options are never confirmed by implication.
