# WENORAQ — Roadmap and Decisions

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/ROADMAP.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Roadmap and Decisions))
   "🗺️ Phase 0 — Discovery and documentation foundation"
   "🗺️ Phase 1 — Foundation and operational MVP"
   "🗺️ Phase 2 — Operational depth and resident Android"
   "🗺️ Phase 3 — Complete modules and analytics"
   "🗺️ Phase 4 — Scale and integrations"
   "✨ Pilot hypothesis"
   "🧭 Open decisions"
   "🧭 Decision log"
```

**Status:** Indicative roadmap, not a delivery commitment. The product scope includes complete modules, but MVP sequencing must be validated with operators.

## 💈 Barber shop MVP — active delivery track

WENORAQ supports a second vertical without weakening the accommodation product direction. The initial commercial validation track is barber shops: prove a narrow, repeatable owner workflow before expanding into additional verticals.

**Implemented:** tenant-scoped overview, service/staff catalogue, appointment booking with staff-overlap protection, customer upsert, appointment status lifecycle, cancellation/no-show controls, service/team create-edit-deactivate management, walk-in checkout with cash/UPI/card receipt records, customer visit history, full appointment payment capture, selected-day collection reconciliation by cash/UPI/card, basic expense capture, and barber shop first-run onboarding with an editable starter service menu, a live setup checklist and tenant-scoped pilot feedback capture.

**Next delivery slices:**
1. Validate starter service pricing, setup completion and operator feedback with the first Hyderabad shops.
2. Use pilot evidence to prioritise reliability and workflow friction before adding features.

**MVP exit:** an owner can configure a shop, manage staff and services, book appointments or walk-ins, complete a service, record payment, and review daily collections without relying on a spreadsheet. Do not expand into messaging, loyalty, inventory or multi-location analytics until pilot usage demonstrates demand.

## 🗺️ Phase 0 — Discovery and documentation foundation

- Interview PG, hostel and co-living operators; observe check-in, allocation, rent, food and complaint workflows.
- Validate the smallest useful pilot and define MVP cuts from the complete product scope.
- Confirm tenant → brand → property ownership and scoped user access.
- Finalise role/permission matrix and module dependency rules.
- Threat-model tenant isolation, authentication, file access, realtime and exports.
- Verify zero-cost licences, services, hosting and deployment feasibility.
- Define data retention, file categories and privacy requirements.
- Define import/export templates, data portability and safe migration procedures.
- Specify backup coverage, restoration drills and measurable recovery objectives.
- Define audit event requirements, retention and privileged-access review.
- Validate operational exception workflows with property operators.
- Define customer onboarding, support, cancellation and offboarding procedures.
- Agree accessibility and connectivity expectations for core workflows.
- Establish testing gates, observability, incident response and release governance.
- Define tenant entitlements, usage metering and resource-protection semantics without finalising deferred pricing.
- Confirm domain/trademark/legal checks and pilot operators.

**Exit:** validated workflows, reviewed architecture, documented open decisions, viable zero-cost development/test path and agreed MVP.

## 🗺️ Phase 1 — Foundation and operational MVP

- Next.js responsive management web application and resident portal.
- NestJS modular monolith with REST/OpenAPI contracts; add GraphQL only for justified aggregation needs.
- PostgreSQL tenant-aware schema, RLS, tenant registry abstraction and authorization tests.
- User, tenant, brand, property, membership, roles and permissions.
- Buildings, floors, rooms, beds/berths, lockers and essential facilities/assets.
- Resident lifecycle and occupancy history.
- Basic rent, deposits, invoices and manual payment records.
- Essential food menus/preferences.
- Announcements, complaints, maintenance and cleaning/staff tasks.
- File metadata, private local filesystem adapter, authenticated streaming, validation, audit and backup/restore.
- Basic role-scoped dashboards/reports.
- Internationalization foundation using the proposed shared i18next approach, English resources, locale preferences and formatting utilities; add reviewed Telugu and Hindi resources before claiming those locales as release-ready. Tenant branding and verified platform subdomain routing.

**Exit:** pilot operators can complete validated daily workflows; tenant/file authorization and restore tests pass.

## 🗺️ Phase 2 — Operational depth and resident Android

- React Native + Expo Android application using the same NestJS APIs.
- Socket.IO realtime chat, presence and operational notifications where pilot workflows require them.
- Visitor management, parking and recurring billing/reminders.
- Advanced asset schedules, utility readings and staff task history.
- Food inventory/purchasing, workforce and housekeeping depth based on operator validation.
- CSV/PDF exports, historical trends, scheduled reports and cross-property comparisons.
- Custom-domain onboarding and expanded notification options after free-only review.
- Laundry, community and other services as pilot demand justifies.

**Exit:** stable web and Android workflows, tested realtime reconnect/catch-up and operational reports.

## 🗺️ Phase 3 — Complete modules and analytics

- Resident community groups, marketplace and moderation.
- Advanced laundry, parking, workforce, food procurement and preventive maintenance.
- Forecasting, anomaly detection and recommendations using transparent statistical methods.
- Advanced analytics, configurable KPIs and scheduled reports.
- Additional Indian languages (Tamil, Kannada and Malayalam) after translation review, plus accessibility and locale-layout improvements.
- Optional self-hosted Weblate only if translation volume justifies it and it passes free-only hosting/licence review.
- Optional self-hosted object-storage adapter only if measured file scale or deployment topology requires it and the provider passes current review.
- Dedicated database placement for tenants whose requirements justify it.

**Exit:** measured reliability, tested migrations and backup/restore, validated analytics and clear operational ownership.

## 🗺️ Phase 4 — Scale and integrations

- Scale realtime across instances using a self-hosted adapter/broker if needed.
- Tenant migration between shared and dedicated database placement.
- Storage migration and resilience improvements.
- Optional integrations for hardware/IoT, payment, identity and communications only after explicit value, licence, privacy and zero-cost review.
- Expand beyond Hyderabad after the operating model is validated.

## ✨ Pilot hypothesis

A small pilot of approximately five properties and 300–500 beds was previously proposed as a hypothesis. Validate the number and mix through operator discovery. Potential Hyderabad discovery areas include Madhapur, Gachibowli, Kondapur, Kukatpally, Ameerpet and Miyapur.

## 🧭 Open decisions

1. Final MVP feature cut and release order.
2. Exact role/permission matrix and module dependencies.
3. Subscription prices, billing capacity method, trial duration/eligibility and grace-period length.
4. Production hosting, database topology and backups under the strict zero-cost constraint; the previously discussed ₹5,000/month figure is not an approved budget.
5. OTP/email/push provider and delivery architecture.
6. GraphQL scope and timing.
7. Socket.IO scale-out/broker choice.
8. File size quotas, retention periods, backup RPO/RTO and future object-storage provider.
9. Custom-domain DNS/HTTPS automation.
10. Legal review of privacy notice, retention and customer agreements.
11. Domain and trademark clearance for WENORAQ.
12. Translation review ownership, release completeness criteria, notification locale policy and PDF font validation.

## 🧭 Decision log

Product: Accommodation Operating System. Customers: PG, hostel and co-living operators. Payer: business/tenant. Ownership: business → brands → properties. Resident access: responsive web + shared Android app. Architecture: Next.js web, NestJS modular monolith, React Native + Expo, PostgreSQL, REST + GraphQL, Socket.IO. Tenant isolation: hybrid shared/dedicated database capability. File storage: provider-neutral abstraction, private local filesystem first, optional self-hosted object storage later. UI: Tailwind + shadcn/ui + custom components. State: TanStack Query + Zustand; Redux Toolkit selectively. Authentication: custom NestJS module, methods introduced progressively. Commercial pricing and bed calculation: deferred. Cost: mandatory zero-cost policy.

## 📁 Additional documentation

- [Confirmed product and architecture decisions](PRODUCT_DECISIONS.md)
- [File storage architecture](FILE_STORAGE.md)
- [Facilities, rooms and equipment catalogue](FACILITIES_EQUIPMENT.md)
- [Mandatory free/open-source technology policy](FREE_ONLY_POLICY.md)
- [Internationalization and localization](modules/INTERNATIONALIZATION.md)
- [Documentation audit](DOCUMENTATION_AUDIT.md)


## 🧭 Detailed decision and module specifications

This document is a cross-cutting summary. The authoritative detailed decisions are maintained separately under [docs/decisions/](decisions/README.md), and each product capability has its own specification under [docs/modules/](modules/README.md). Consult the [Product Decision Register](PRODUCT_DECISIONS.md) for confirmed/deferred/open status. Avoid duplicating detailed module workflows here; update the focused specification first when scope changes.
