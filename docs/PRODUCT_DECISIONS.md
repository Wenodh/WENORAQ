# WENORAQ — Product Decision Register

**Purpose:** Concise status index. The chronological, detailed decision source of truth is [docs/decisions/](decisions/README.md). Functional module specifications are in [docs/modules/](modules/README.md).

## Status conventions
- **Confirmed:** explicitly selected by the product owner.
- **Confirmed scope:** desired capability scope selected; not necessarily MVP or implemented.
- **Confirmed direction:** architecture/product direction selected; detailed implementation choices may remain open.
- **Deferred:** no option selected or commercial parameters postponed.
- **Proposed/Open:** recommendation or discovery item not approved.

## Decisions D01–D36
See the [complete decision index](decisions/README.md) for all 36 individual documents, alternatives, rules, technical implications and deferred items.

## Commercial decisions deliberately deferred
- Pricing model alternatives: per bed, per property, hybrid, tier-based. Per-bed was a preferred direction, not final approval.
- Billable capacity alternatives: registered beds, active beds, occupied beds, maximum monthly capacity.
- Trial eligibility: once per business, once per brand, once per property, platform-admin controlled.
- Actual prices, trial duration, trial limits, billing frequency, proration, upgrades/downgrades, cancellation timing, tax treatment and payment gateway/provider.

See [D20 pricing model](decisions/20-pricing-model.md), [D21 capacity formula](decisions/21-capacity-formula.md), [D25 trial eligibility](decisions/25-trial-eligibility.md) and [SUBSCRIPTIONS.md](SUBSCRIPTIONS.md). Earlier illustrative prices are not approved.

## Other open work
- MVP scope cuts and delivery sequence.
- Detailed role/permission matrix and module dependency graph.
- Zero-cost production hosting, backups, storage hardware and deployment topology.
- OTP/email/push provider and delivery architecture.
- API versioning, rate limits, GraphQL launch scope and realtime scale-out.
- File limits, quotas, retention, malware scanning and recovery objectives.
- Legal review, privacy notices, customer contracts and retention schedules.
- Domain, trademark and app-store availability.
- KPI formulas, moderation policy and marketplace operating rules.

## Governance
Update the detailed Dxx record first, then this register and affected PRD, architecture, data model, security/privacy, roadmap and subscription documents. Recommendations and unanswered options are never confirmed by implication.
