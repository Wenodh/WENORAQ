# WENORAQ — Confirmed Product and Architecture Decisions

**Status:** Working decision register. This document records the direction selected during product discovery. It is not evidence that any feature has been implemented.

## How to read this register

- **Confirmed direction** means the user selected that product/architecture approach.
- **Proposed implementation** describes how the direction may be implemented; validate details before coding.
- **Deferred** means options must remain open and must not be treated as a final commercial or technical commitment.
- The mandatory [free-only policy](FREE_ONLY_POLICY.md) overrides convenience or default vendor recommendations.

## 1. Product and operating model

| Area | Recorded direction |
|---|---|
| Product | Multi-tenant, white-label Accommodation Operating System |
| Initial market | Hyderabad, India; design for broader Indian rollout |
| Customer/account boundary | Accommodation business/tenant |
| Ownership hierarchy | One business can own multiple brands; each brand can own multiple properties |
| User access | Business-, brand- and property-scoped assignments; one user may have different roles at different scopes |
| Roles | Predefined roles plus custom roles and granular permissions |
| Module configuration | Hierarchical platform → business → brand → property, with lower levels unable to override a higher-level disabled capability |
| Subscription payer | Business/tenant |
| Resident access | Responsive web portal and dedicated shared Android app |
| Branding | Tenant and property white-label configuration; platform subdomains and verified customer domains |

## 2. Product module scope selected as complete

The following modules were selected at the complete/advanced scope during discovery. Detailed workflows, MVP boundaries, privacy rules and acceptance criteria must be specified in the PRD and focused module documents before implementation.

- Food and mess: meal schedules, menus, templates, preferences, subscriptions/entitlements, attendance, feedback, recipes, ingredients, stock, purchasing, suppliers, costing, wastage and analytics.
- Infrastructure and utilities: asset register, maintenance, inspections, warranties, runtime, fuel, electricity/water readings, utility bills and operating reports.
- Resident lifecycle: enquiry, application, booking, check-in, active stay, transfer, renewal, checkout, group/walk-in/institutional bookings, deposits and auditable history.
- Finance: charges, rent, prorating, advances, deposits, invoices, receipts, partial payments, refunds, expenses, suppliers, reconciliation and reporting. Initial scope is not statutory accounting/GST filing or bank disbursement.
- Communication: in-app notifications, direct/group chat, announcements, templates, workflows, scheduling and analytics. Email, push, SMS and WhatsApp remain subject to free-only provider review.
- Maintenance: reactive requests, preventive schedules, assignments, vendors, parts, expenses, verification, SLA and analytics.
- Workforce: staff profiles, assignments, attendance, shifts, leave, tasks, salary records/calculations, overtime and analytics; no statutory payroll compliance, tax filing or bank salary disbursement in initial scope.
- Housekeeping: recurring cleaning, checklists, teams, supervisor verification, consumables, deep cleaning, hygiene inspection and analytics.
- Visitor/access: registration, resident approval, visitor hours, overnight requests, optional QR passes, deliveries, restrictions and audit logs. Hardware integration is later/optional.
- Laundry: requests, collection/processing/delivery, item tracking, subscriptions, pricing, vendors, equipment, batches, claims, inventory and analytics.
- Parking/vehicles: inventory, allocations, resident/visitor/staff vehicles, pricing, reservations, EV charging and violations; hardware integrations optional.
- Resident community: noticeboard, announcements, events, polls, community posts, shared activities, lost and found, roommate preferences, resident profiles, groups, marketplace, moderation and engagement analytics.
- Reports and analytics: role-specific dashboards, cross-business/brand/property comparisons, historical trends, configurable KPIs, drill-downs, exports, scheduled reports, forecasting, anomaly detection and recommendations.

“Complete” is a product-scope direction, not a commitment to ship every subfeature in the MVP. Use phased delivery and operator validation.

## 3. Access, language and dashboards

- Users choose their own preferred language. Platform Super Admin controls supported languages; tenant/brand/property settings control available languages and defaults. Initial candidates: English, Telugu and Hindi.
- Role-based dashboards expose only data permitted by business, brand, property and module permissions.
- Distinguish subscription entitlements, tenant module configuration and user permissions.
- Reports must enforce the same tenant/property access rules as operational screens and exports.

## 4. Subscription and commercial decisions

### Confirmed direction
- One subscription/account per business, covering its brands and properties.
- Per-bed pricing is the preferred pricing direction.
- Manual UPI/bank transfer is the initial subscription-payment approach with platform-admin verification.
- Automated subscription payment capability may be added later as an optional path.
- Trial offer is time-limited; exact duration is not selected.
- Expiry lifecycle: configurable grace period, then read-only mode; historical data remains viewable/exportable and no automatic deletion occurs solely due to non-renewal.

### Explicitly deferred — do not finalise
**Pricing basis alternatives to preserve:** per bed, per property, hybrid base fee plus capacity/property usage, and tier-based plans.

**Bed-counting alternatives to preserve:** registered bed capacity, active bed capacity, occupied beds only, and maximum monthly active capacity.

**Trial eligibility alternatives to preserve:** once per business, once per brand, once per property, or platform-admin controlled.

**Still undecided:** rupee prices, trial duration, grace-period length, trial feature limits, trial eligibility, billing frequency, capacity calculation, proration, upgrades/downgrades, cancellation effective date, tax treatment and payment gateway/provider.

Do not publish or implement a final price table based on earlier illustrative examples. Commercial amounts are explicitly postponed.

## 5. Platform administration

Complete Platform Super Admin capabilities are required: tenant lifecycle, subscription/payment/trial administration, global module/language configuration, platform roles, tenant support, audited support impersonation, platform analytics, feature flags/rollouts, security events, incident management, exports and account lifecycle controls.

Impersonation must be explicit, reason-coded, limited to authorised support roles and fully audited. It must not silently bypass tenant isolation.

## 6. Tenant data isolation

Hybrid tenant isolation is the selected direction:

- Shared PostgreSQL database/schema is the default for most businesses.
- A dedicated database may be used for a business when justified by isolation, compliance, performance or operational requirements.
- A tenant registry and server-side routing select the correct database.
- The same application/domain model and API contracts apply to both modes.
- Plan migration from shared to dedicated storage without changing user experience.
- Tenant ID is never trusted from client input. Application authorisation and database-level controls are both required.
- PostgreSQL RLS, composite tenant-aware constraints, negative cross-tenant tests, tenant-aware backups and migrations are required for shared storage.

Hybrid is a capability direction; dedicated databases are not required at launch.

## 7. Application and API architecture

| Layer | Selected direction |
|---|---|
| Web | Next.js + React + TypeScript |
| Backend | Separate NestJS modular monolith |
| Android | React Native + Expo + TypeScript |
| Database | PostgreSQL |
| ORM | Prisma candidate; verify licence/features before adoption |
| API | REST + GraphQL hybrid |
| REST contract | OpenAPI documentation and generated clients where useful |
| Realtime | NestJS WebSocket gateways using Socket.IO |
| Styling | Tailwind CSS + shadcn/ui + WENORAQ-specific components |
| Client/server state | TanStack Query for server state; Zustand for lightweight client state; Redux Toolkit only where complex workflows justify it |
| Authentication | Custom NestJS authentication module |
| Storage | Provider-neutral StorageService; local filesystem first; optional self-hosted object storage adapter later |

Do not add multiple libraries to solve the same state problem. Do not duplicate business rules in the Android app.

### Authentication direction

Required login methods: email/password, mobile OTP, Google sign-in, and possible future passkeys. The selected implementation foundation is custom NestJS authentication rather than a mandatory external identity provider.

Implement methods progressively. Email/password is a sensible first release. OTP delivery and Google OAuth must be assessed for terms, availability and cost; no paid SMS/email/identity API is approved. Use secure password hashing, token rotation/session revocation, throttling, recovery controls and audit events. Authentication does not imply tenant/property authorisation.

### REST and GraphQL boundaries

Use REST for conventional commands, CRUD, authentication and resource workflows. Use GraphQL where client-specific aggregation and cross-module dashboard queries offer a clear benefit. Both must call shared domain/application services and enforce identical tenant/property/module/permission checks. Add query depth/complexity limits, pagination and field-level data protection. GraphQL must not become an authorisation bypass.

### Realtime direction

Socket.IO is selected for two-way real-time chat, presence and interactive notifications. Persist messages and important events in PostgreSQL. Authenticate every connection, authorise room joins server-side, scope rooms to tenant/brand/property/record and prevent tenant identifiers supplied by clients from granting access. Start with the simplest viable single-instance event path; add a self-hosted broker only when multiple instances require it.

## 8. File storage direction

Selected direction: **provider abstraction with gradual hybrid adoption**.

- Define a provider-neutral NestJS StorageService.
- Start with private local filesystem storage for development/early controlled deployment.
- Keep uploads outside the public web root; use opaque generated object keys and PostgreSQL metadata.
- Add self-hosted object storage only when justified by measured scaling/availability needs and after licence, maintenance, hardware and operating-cost review.
- Temporary local staging may be used for processing; it is not permanent storage.
- No paid cloud storage, CDN, bandwidth or metered file API is approved.

See [FILE_STORAGE.md](FILE_STORAGE.md) for the detailed design. The selection of a specific object-storage product, production topology, quotas and retention periods remains open.

## 9. Free-only requirement

Every package, SDK, API, hosted service, build tool, database, storage engine and integration must pass [FREE_ONLY_POLICY.md](FREE_ONLY_POLICY.md). No paid or uncertain-cost dependency may be added without the project owner explicitly changing the policy. A free client library does not make a paid hosted service acceptable.

## 10. Deferred decisions and next discovery work

- Final MVP feature cuts and delivery order for the complete module scope.
- Exact role/permission matrix and custom-role administration workflows.
- Subscription prices, capacity calculation, trial duration/eligibility and grace-period length.
- Production hosting, database topology, backup hardware and deployment topology under the zero-cost constraint.
- Exact OTP delivery and email/push providers.
- GraphQL scope and whether it is needed in the first release.
- Socket.IO scale-out/broker choice.
- Production file-storage adapter and retention schedule.
- API versioning, rate limits and external integration policy.
- Legal review, privacy notices, retention and customer contracts.
- Domain, trademark and app-store availability checks.

Update this register when a decision is explicitly confirmed or changed. Do not infer confirmation from a recommendation or an unsubmitted UI selection.
