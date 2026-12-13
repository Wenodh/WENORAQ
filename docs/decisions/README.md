# WENORAQ — Detailed Decision Records

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/README.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Detailed Decision Records))
   "✨ Related specifications"
   "🧭 Governance"
```

This directory contains one authoritative record for every product decision made during discovery. Chronological decision IDs D01–D39 follow the conversation order. Each document records status, selected direction, alternatives, business rules, implementation/security implications and deferred items.

**Status labels matter:** Confirmed means explicitly selected. Confirmed scope means the capability scope was selected, not that it is implemented. Deferred means no option was selected. Confirmed direction means the architecture/product direction was selected but implementation details remain open.

| ID | Decision | Status | Detailed record |
|---|---|---|---|
| D01 | Business → brands → properties | Confirmed | [D01](01-business-ownership.md) |
| D02 | Multi-level user access scope | Confirmed | [D02](02-user-access-scope.md) |
| D03 | Predefined + custom roles and granular permissions | Confirmed | [D03](03-roles-permissions.md) |
| D04 | Hierarchical module configuration | Confirmed | [D04](04-hierarchical-modules.md) |
| D05 | Complete food and mess | Confirmed scope | [D05](05-food-mess.md) |
| D06 | Individual language preference | Confirmed | [D06](06-language-localization.md) |
| D07 | Complete infrastructure and utilities | Confirmed scope | [D07](07-infrastructure-utilities.md) |
| D08 | Complete resident lifecycle | Confirmed scope | [D08](08-resident-lifecycle.md) |
| D09 | Complete financial management | Confirmed scope | [D09](09-finance.md) |
| D10 | Advanced communications and notifications | Confirmed scope | [D10](10-communications.md) |
| D11 | Complete maintenance | Confirmed scope | [D11](11-maintenance.md) |
| D12 | Complete workforce | Confirmed scope | [D12](12-workforce.md) |
| D13 | Complete housekeeping | Confirmed scope | [D13](13-housekeeping.md) |
| D14 | Complete visitor and access management | Confirmed scope | [D14](14-visitor-access.md) |
| D15 | Complete laundry | Confirmed scope; optional per property | [D15](15-laundry.md) |
| D16 | Complete parking and vehicles | Confirmed scope; optional per property | [D16](16-parking.md) |
| D17 | Complete resident community and engagement | Confirmed scope | [D17](17-resident-community.md) |
| D18 | Complete reports and analytics | Confirmed scope | [D18](18-reports-analytics.md) |
| D19 | Resident web portal + Android app | Confirmed | [D19](19-resident-platforms.md) |
| D20 | Subscription pricing model | Deferred; per-bed is only preferred direction | [D20](20-pricing-model.md) |
| D21 | Billable bed-capacity formula | Deferred; all four alternatives preserved | [D21](21-capacity-formula.md) |
| D22 | Subscription payment collection | Confirmed direction: manual first, optional automation later | [D22](22-subscription-payments.md) |
| D23 | Expiry, grace period and read-only lifecycle | Confirmed | [D23](23-expiry-lifecycle.md) |
| D24 | Time-limited free trial | Confirmed; parameters deferred | [D24](24-free-trial.md) |
| D25 | Trial eligibility | Deferred; all four alternatives preserved | [D25](25-trial-eligibility.md) |
| D26 | Complete Platform Super Admin | Confirmed scope | [D26](26-platform-admin.md) |
| D27 | Hybrid tenant data isolation | Confirmed direction | [D27](27-tenant-isolation.md) |
| D28 | Separate NestJS modular-monolith backend | Confirmed direction | [D28](28-backend-architecture.md) |
| D29 | React Native + Expo Android app | Confirmed direction | [D29](29-android-technology.md) |
| D30 | Tailwind + shadcn/ui + custom design system | Confirmed direction | [D30](30-frontend-design-system.md) |
| D31 | TanStack Query + Zustand; Redux when justified | Confirmed direction | [D31](31-state-management.md) |
| D32 | Email/password + Google and extensible OAuth | Confirmed product direction | [D32](32-auth-methods.md) |
| D33 | Supabase Auth; WENORAQ-owned authorization | Confirmed architecture | [D33](33-auth-implementation.md) |
| D34 | Hybrid REST + GraphQL API | Confirmed direction | [D34](34-api-architecture.md) |
| D35 | Socket.IO realtime | Confirmed direction | [D35](35-realtime.md) |
| D36 | Provider-neutral file storage; local first | Confirmed direction | [D36](36-file-storage.md) |
| D37 | Global resident identity and onboarding | Confirmed | [D37](37-global-resident-identity-and-onboarding.md) |
| D38 | Resident-authorised cross-business references | Confirmed | [D38](38-cross-business-resident-references.md) |
| D39 | Unified resident dashboard and history | Confirmed | [D39](39-resident-dashboard-and-history.md) |

D06's technical implementation recommendation is documented separately in [Internationalization and Localization](../modules/INTERNATIONALIZATION.md). The library choice remains a proposed implementation direction until package/version/licence validation.

## 🗂️ Legacy decision-summary aliases

The following older files were retained as compatibility paths for existing links. They are **not** decision records and must not be used as sources of requirements. Their former summaries have been superseded by the canonical records below.

| Legacy path | Canonical record(s) |
|---|---|
| [01-business-ownership.md](01-business-ownership.md) | [D01](01-ownership-and-tenant-model.md) |
| [02-user-access-and-role-model.md](02-user-access-and-role-model.md) | [D02](02-user-access-scope.md), [D03](03-roles-permissions.md) |
| [03-module-configuration-and-entitlements.md](03-module-configuration-and-entitlements.md) | [D04](04-hierarchical-modules.md) |
| [04-language-and-localization.md](04-language-and-localization.md) | [D06](06-language-localization.md) |
| [05-tenant-isolation-and-deployment.md](05-tenant-isolation-and-deployment.md) | [D27](27-tenant-isolation.md) |
| [06-application-architecture.md](06-application-architecture.md) | [D28](28-backend-architecture.md), [D29](29-android-technology.md), [D30](30-frontend-design-system.md), [D31](31-state-management.md) |
| [07-authentication-api-and-realtime.md](07-authentication-api-and-realtime.md) | [D32](32-auth-methods.md), [D33](33-auth-implementation.md), [D34](34-api-architecture.md), [D35](35-realtime.md) |
| [08-platform-administration.md](08-platform-administration.md) | [D26](26-platform-admin.md) |

The alias files intentionally contain only a supersession notice. Their previous content remains recoverable from Git history. Update links to point directly to canonical records when touching dependent documents. Do not create new legacy aliases.

## ✨ Related specifications

- [Module specifications](../modules/README.md) — detailed functional scope for each business module.
- [Resident management and identity](../modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md) — detailed registration, identity, account, portal and reference workflows.
- [Internationalization and localization](../modules/INTERNATIONALIZATION.md) — language hierarchy, shared web/mobile translation architecture and locale rules.
- [Documentation audit](../DOCUMENTATION_AUDIT.md) — consistency findings and remaining readiness gaps.
- [Product decision register](../PRODUCT_DECISIONS.md) — concise status index.
- [Architecture](../ARCHITECTURE.md), [data model](../DATA_MODEL.md), [security and privacy](../SECURITY_PRIVACY.md), [subscriptions](../SUBSCRIPTIONS.md), [file storage](../FILE_STORAGE.md) and [free-only policy](../FREE_ONLY_POLICY.md) — cross-cutting specifications.

## 🧭 Governance

Update the relevant Dxx record first when a decision changes. Then update this index, the product decision register and all dependent specifications. Never turn a recommendation, example price or deferred alternative into an approved requirement without explicit product-owner confirmation. “Complete” describes intended scope, not an MVP delivery commitment or implemented functionality.
