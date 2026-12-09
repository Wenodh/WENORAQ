# WENORAQ — Product Requirements

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/PRD.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Product Requirements))
   "👥 1. Customer, hierarchy and roles"
   "👥 2. Platform and resident access"
   "👥 3. Tenant, brand and property"
   "✨ 4. Inventory and facilities"
   "👥 5. Resident lifecycle"
   "✨ 6. Complete functional modules"
   "🍽️ Food and mess"
   "💳 Billing and financial management"
```

**Status:** Draft product specification. Scope requires operator validation; not all complete-scope features belong in the first release.

See [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md) for the decision register and [ROADMAP.md](ROADMAP.md) for sequencing.

## 👥 1. Customer, hierarchy and roles

The paying customer is an accommodation business/tenant. A tenant may own multiple brands; each brand may own multiple properties. Users may be assigned at business, brand or property scope and may hold different roles at different scopes.

Predefined role candidates include Platform Super Admin, Business Owner, Business Admin, Brand Manager, Property Manager, Warden, Accountant, HR/Staff Manager, Kitchen Manager, Maintenance Staff, Housekeeping Staff, Security Staff and Resident. Support custom roles and granular permissions: View, Create, Edit, Delete, Approve, Export and Manage. Sensitive actions (refunds, financial adjustments, role changes, impersonation and subscription changes) require restricted permissions and audit records.

Role names alone must not grant access to every property. Evaluate tenant membership, scope assignment, subscription entitlement, module configuration and individual permission.

## 👥 2. Platform and resident access

- Management uses a responsive Next.js web application.
- Residents can use a responsive web portal and a shared React Native + Expo Android app.
- Web and Android use the same NestJS APIs, identity, permissions and domain services.
- Build and validate web workflows first; Android follows after core API contracts stabilise.
- Platform Super Admin has a separate administration console with tenant lifecycle, subscription operations, global configuration, feature flags, support and audit capabilities.

## 👥 3. Tenant, brand and property

Create a business tenant, multiple brands under it and multiple properties per brand. Configure property type, address, policies, default language, status and enabled modules. Users can be assigned across the hierarchy with explicit scope.

## ✨ 4. Inventory and facilities

Model building → floor → room → bed/berth. Track bed-level states: Available, Reserved, Occupied, Maintenance and Blocked. Prevent overlapping active assignments and retain history.

Model the physical property: blocks, floors (basement, ground, terrace and custom labels), rooms and dimensions, bathrooms, kitchens/pantries, dining spaces, beds/berths, mattress sizes, lockers/wardrobes and shared facilities. Maintain a configurable catalogue for geysers/water heaters, gas/electric/induction cooking appliances, AC types, fans, TVs, lighting, power backup, water systems, laundry equipment, gym equipment, lifts, networking and other assets. See [FACILITIES_EQUIPMENT.md](FACILITIES_EQUIPMENT.md).

## 👥 5. Resident lifecycle

Support enquiry → application → booking/reservation → check-in → active resident → transfer/renewal → check-out → former resident. Include group bookings, walk-ins, contacts, documents where justified, status/agreement history, roommate assignment, deposits/refunds, bed transfer across properties, check-in/out checklists and institutional bookings. Preserve auditable occupancy and financial history after checkout. Revoke operational access appropriately after checkout.

Collect only necessary profile and emergency-contact information. Avoid mandatory Aadhaar collection.

## ✨ 6. Complete functional modules

“Complete” below records the selected product scope; it does not mean every capability is part of the MVP.

### 🍽️ Food and mess

Meal categories and schedules; daily/weekly/monthly menus; reusable templates; dietary preferences; kitchen assignments; meal subscriptions/entitlements; attendance; feedback; expenses; recipes; ingredient management; kitchen stock; purchase orders; supplier management; food costing; wastage and kitchen analytics. Keep menu planning, meal attendance and inventory independently configurable.

### 💳 Billing and financial management

Rent, daily/weekly stays, advances, prorated charges, deposits, deductions/refunds, additional charges (electricity, food, laundry, parking and maintenance), invoices/receipts, cash/UPI/bank/card/manual entries, expenses, suppliers, budgets, cashflow, reminders, reconciliation and reports. Store INR in integer paise. Preserve immutable/audited financial history; separate invoices, payments, refunds and expenses; support partial payments and idempotency. Start with manual UPI/bank reference entry. Initial scope is not statutory accounting/GST filing or bank disbursement.

### 📣 Communication and notifications

In-app notifications, direct/group chat, announcements targeted by business/brand/property/role/resident, templates, automated workflows, scheduled messages and analytics. Conversations may link to residents, complaints, bookings and maintenance. Email, Android push, SMS and WhatsApp are optional integrations subject to current terms and the mandatory free-only policy. In-app delivery must work without an external provider.

### 🏗️ Maintenance and infrastructure

Reactive requests, categories, priority, assignments, staff/vendors, execution status, notes/photos/parts, expenses, verification, closure, preventive schedules, asset-linked service history, spare parts, recurring maintenance, SLA tracking, vendor management and analytics. Track generator/inverter/UPS/solar, batteries, meters, pumps, water systems, utility readings, runtime, fuel, electricity/water bills and operational expenses. Manual readings first; hardware/IoT later.

### 🏡 Workforce

Staff profiles, employment, multi-property assignments, attendance, shifts, leave, tasks, salary records, payroll calculations, overtime, performance, documents and analytics. Initial scope excludes statutory payroll compliance, tax filing and bank salary disbursement.

### 🏡 Housekeeping

Scheduled/recurring cleaning for rooms, bathrooms, kitchen, corridors, terraces, gym and shared spaces; staff/team assignments; checklists; supervisor verification; consumables; deep cleaning; hygiene inspections; resident complaints and analytics.

### 👥 Visitors and access

Visitor registration, resident approvals, visiting hours, overnight guest requests, optional QR passes, deliveries, restrictions, emergency visitor lists, reports and analytics. Policies are configurable per property; reception entry is the initial workflow. Physical locks/biometric integrations are later and optional.

### 🏡 Laundry

Resident requests, collection/processing/delivery, item tracking, subscriptions, pricing, billing, vendors, equipment, processing batches, loss/damage claims, inventory, staff productivity and analytics. Optional per brand/property.

### 🏡 Parking and vehicles

Parking inventory, vehicles (bike, scooter, car, bicycle, EV), allocation, availability, visitor parking, pricing, reservations, EV charging, violations, access records, staff vehicles and analytics. Hardware/EV integrations optional.

### 👥 Resident community and engagement

Noticeboard, announcements, events, polls, community posts, shared activities, lost and found, roommate preferences, resident profiles, community groups, marketplace, moderation and engagement analytics. Include reporting/blocking, moderation queues, visibility controls and clear marketplace safety/retention rules before launch.

### 📊 Reports, dashboards and analytics

Role-specific dashboards; business/brand/property comparisons; occupancy, admissions, revenue, expenses, dues, food, workforce, maintenance, housekeeping, visitor, laundry, parking, community and utility reports; historical trends; configurable KPIs; drill-down; CSV/PDF exports; scheduled reports; forecasts; anomaly detection and recommendations. Enforce the same scope rules on reports and exports as on operational data. Start with transparent statistical methods and explain assumptions.

## 🌐 7. Languages

Platform Super Admin controls supported languages. Tenant/brand/property configure available languages and defaults. Each user independently chooses their preferred language. Initial locales: English (India, `en-IN`), Telugu (`te-IN`) and Hindi (`hi-IN`); later Tamil, Kannada and Malayalam. Optional device-language detection may suggest a first-visit choice but must not override a saved preference. Use locale-aware dates/numbers/currency and preserve original user-generated content. The proposed implementation is the i18next + react-i18next ecosystem shared across web and Android, with native `Intl` formatting and Expo device-locale detection. See [Internationalization and Localization](modules/INTERNATIONALIZATION.md).

## 💳 8. Subscription and commercial requirements

One subscription/account per business covers its brands and properties. Per-bed pricing is the preferred direction, but exact pricing and billing capacity calculation are deferred. Preserve the alternatives in [SUBSCRIPTIONS.md](SUBSCRIPTIONS.md) and do not publish illustrative amounts as approved prices.

Initial subscription collection is manual UPI/bank transfer with platform-admin verification. Automated payment gateway support may be optional later only after free-only review and explicit approval.

Offer a time-limited free trial; duration, eligibility and feature limits are deferred. Do not automatically convert a trial into a paid subscription or charge a saved payment method.

Lifecycle direction: active → configurable grace period after expiry → read-only mode. Owners retain historical view/export access; no automatic data deletion solely due to non-renewal. Exact grace period, cancellation and retention rules remain open.

## 🏗️ 9. Authentication and API

Custom NestJS authentication foundation. Product login methods: email/password, mobile OTP, Google sign-in and possible future passkeys, introduced progressively after provider/terms/cost review. Authentication is separate from authorization.

Use REST + OpenAPI for standard workflows and GraphQL selectively for complex dashboards/aggregations. Both share domain services and authorization. Use Socket.IO for real-time chat, presence and updates. See [ARCHITECTURE.md](ARCHITECTURE.md).

## 📁 10. File uploads and documents

Support private resident, staff, finance, maintenance, asset and operational attachments. Use a provider-neutral StorageService, local private filesystem first, and optional self-hosted object storage later. Every file must have tenant/property ownership metadata, generated opaque keys, server-side validation, authorization on every read, retention rules, audit events and backup/restore coverage. No public static exposure of private documents. See [FILE_STORAGE.md](FILE_STORAGE.md).

## ✨ 11. Platform Super Admin

Complete administration includes business lifecycle; subscriptions, payments and trials; global module/language availability; platform roles; audited tenant support/impersonation; usage and platform analytics; feature flags and staged rollouts; security/incident management; tenant exports and account lifecycle. Privileged actions require least privilege, justification where appropriate and audit records.

## 🗺️ 12. Proposed MVP and phased delivery

Prioritise validated core operator workflows: tenant/brand/property setup; user/scope permissions; building/room/bed inventory; resident lifecycle; basic rent/deposits/manual payments; essential food menus; announcements; complaints/maintenance; cleaning/staff tasks; basic reports; privacy/security/audit; responsive web. Keep the Android app on the same API foundation and phase its release after web workflows stabilise.

Advanced food inventory, full workforce/payroll calculations, community marketplace, extensive forecasting, integrations, IoT and advanced object storage may follow after pilot validation. The full scope does not force every module into MVP.

## ✅ 13. Acceptance criteria

- No cross-tenant reads/writes, including guessed IDs and altered payloads.
- Brand and property access follows explicit scoped membership.
- Managers can only access assigned properties.
- Beds cannot have overlapping active occupancy.
- Residents cannot see another resident's bills or private complaints.
- Financial corrections create auditable adjustments, not destructive edits.
- Duplicate payment submissions are idempotent.
- Notifications do not block core transactions.
- Language changes update UI labels without rewriting message history.
- Cleaning tasks respect configured resident preferences.
- Deactivated users lose access to tenant resources.
- File reads, uploads, exports and deletes enforce tenant/property authorization.
- WebSocket room joins and GraphQL resolvers enforce the same authorization as REST.
- Subscription expiry never silently deletes tenant records.

## ✅ 14. Discovery and validation

Validate operator workflows, bed allocation and transfers, rent cycles/deposits, food billing, mobile usage by role, onboarding data minimisation, UPI reconciliation, cleaning expectations, visitor policy, support expectations, file retention, staff operations and the differences between small and multi-property businesses.

## 🏗️ 15. Technology and cost constraint

All libraries, frameworks, developer tools and production services must comply with [FREE_ONLY_POLICY.md](FREE_ONLY_POLICY.md). Paid software, paid APIs, paid plans, metered usage, hidden charges and trial-to-paid dependencies are prohibited unless the project owner explicitly changes this requirement. A free library paired with paid hosting or an API is not acceptable.


## 🧭 Detailed decision and module specifications

This document is a cross-cutting summary. The authoritative detailed decisions are maintained separately under [docs/decisions/](decisions/README.md), and each product capability has its own specification under [docs/modules/](modules/README.md). Consult the [Product Decision Register](PRODUCT_DECISIONS.md) for confirmed/deferred/open status. Avoid duplicating detailed module workflows here; update the focused specification first when scope changes.
