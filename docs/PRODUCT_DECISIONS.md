# WENORAQ — Product Decision Register

**Purpose:** Concise index and status register. Detailed decisions live in `docs/decisions/`; product capability specifications live in `docs/modules/`.

## Status conventions
- **Confirmed** — explicitly selected by the product owner.
- **Deferred** — intentionally not selected; preserve alternatives.
- **Proposed** — recommendation only; not approved.
- **Open** — needs further discovery.
- **Not implemented** — documented scope does not imply working software.

## Confirmed decision index

| ID | Decision | Status | Detailed document |
|---|---|---|---|
| D01 | Business → brands → properties ownership | Confirmed | [Ownership model](decisions/01-ownership-and-tenant-model.md) |
| D02 | Multi-level user assignments; predefined + custom roles; granular permissions | Confirmed direction | [Access and roles](decisions/02-user-access-and-role-model.md) |
| D03 | Hierarchical platform/business/brand/property module configuration | Confirmed | [Module configuration](decisions/03-module-configuration-and-entitlements.md) |
| D04 | Individual user language preference | Confirmed | [Localization](decisions/04-language-and-localization.md) |
| D05 | Shared database default; optional dedicated tenant database | Confirmed direction | [Tenant isolation](decisions/05-tenant-isolation-and-deployment.md) |
| D06 | Modular monolith and application technology direction | Confirmed direction | [Application architecture](decisions/06-application-architecture.md) |
| D07 | Custom auth foundation; REST + GraphQL; Socket.IO realtime | Confirmed direction | [Auth, API and realtime](decisions/07-authentication-api-and-realtime.md) |
| D08 | Platform Super Admin control-plane capabilities | Confirmed scope | [Platform administration](decisions/08-platform-administration.md) |
| D09 | Complete food and mess | Confirmed scope | [Food and mess](modules/FOOD_AND_MESS.md) |
| D10 | Complete infrastructure and utilities | Confirmed scope | [Infrastructure](modules/INFRASTRUCTURE_AND_UTILITIES.md) |
| D11 | Complete resident lifecycle | Confirmed scope | [Resident lifecycle](modules/RESIDENT_LIFECYCLE.md) |
| D12 | Complete financial management | Confirmed scope | [Finance](modules/FINANCE.md) |
| D13 | Advanced communications and notifications | Confirmed scope | [Communications](modules/COMMUNICATIONS.md) |
| D14 | Complete/advanced maintenance | Confirmed scope | [Maintenance](modules/MAINTENANCE.md) |
| D15 | Complete workforce | Confirmed scope | [Workforce](modules/WORKFORCE.md) |
| D16 | Complete housekeeping | Confirmed scope | [Housekeeping](modules/HOUSEKEEPING.md) |
| D17 | Complete visitor and access management | Confirmed scope | [Visitor access](modules/VISITOR_ACCESS.md) |
| D18 | Complete/advanced laundry | Confirmed; optional per property | [Laundry](modules/LAUNDRY.md) |
| D19 | Complete/advanced parking and vehicles | Confirmed; optional per property | [Parking](modules/PARKING_VEHICLES.md) |
| D20 | Complete resident community and engagement | Confirmed scope | [Resident community](modules/RESIDENT_COMMUNITY.md) |
| D21 | Complete reports and analytics | Confirmed scope | [Reports and analytics](modules/REPORTS_ANALYTICS.md) |
| D22 | Provider-neutral file storage; local filesystem first | Confirmed direction | [File storage](FILE_STORAGE.md) |
| D23 | Tenant/property white-label branding | Confirmed direction | [White label](WHITE_LABEL.md) |
| D24 | Strict zero-cost software/services | Mandatory constraint | [Free-only policy](FREE_ONLY_POLICY.md) |

“Complete” describes the desired product scope, not an MVP delivery commitment. Follow phased implementation and operator validation.

## Deferred commercial decisions

The business/tenant is the subscription customer. Per-bed pricing is the preferred direction, but neither prices nor the exact billable capacity formula are final.

Preserve all alternatives:
- Pricing basis: per bed, per property, hybrid base fee plus capacity/property usage, or tier-based plans.
- Bed capacity: registered capacity, active capacity, occupied beds only, or maximum monthly active capacity.
- Trial eligibility: once per business, once per brand, once per property, or platform-admin controlled.

Also deferred: rupee prices, trial duration, grace period, trial feature limits, billing frequency, proration, upgrades/downgrades, cancellation effective date, tax treatment and payment gateway/provider. See [SUBSCRIPTIONS.md](SUBSCRIPTIONS.md). Earlier illustrative prices are not approved.

## Other open decisions
- MVP feature cuts and delivery order.
- Exact role/permission matrix and inheritance semantics.
- Production hosting, durable storage, backup hardware and deployment topology under zero-cost constraints.
- OTP/email/push provider and delivery architecture.
- API versioning, rate limits, GraphQL launch scope and realtime scale-out.
- File quotas, upload limits, retention, malware scanning and production object storage.
- Legal review, privacy notices, customer contracts and retention schedules.
- Domain, trademark and app-store availability.
- KPI definitions, moderation policy and marketplace operating rules.

## Governance
Update the detailed decision/module document first, then this register and affected PRD, architecture, data model, security and roadmap references. Never promote a recommendation or unanswered choice to confirmed.
