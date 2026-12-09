# WENORAQ — Domain Data Model

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/DATA_MODEL.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Domain Data Model))
   "✨ 1. Core hierarchy"
   "✨ 2. Proposed entities"
   "🗄️ 3. Non-negotiable data rules"
   "🔐 Global resident identity and tenant boundaries"
   "👥 Tenant integrity"
   "🗄️ Hybrid database placement"
   "✨ Bed occupancy"
   "✨ Money"
```

**Status:** Conceptual model only. This is not a Prisma schema, migration or implementation commitment.

## ✨ 1. Core hierarchy

`Platform → Tenant/Business → Brands → Properties → Buildings → Floors → Rooms → Beds/Berths`

A tenant is the subscription and data-isolation boundary. A tenant may own multiple brands; a brand may own multiple properties. Operational records attach to the correct tenant and, where applicable, brand/property scope.

## ✨ 2. Proposed entities

- **Identity/access:** users, credentials, oauth_identities, sessions, refresh_token_verifiers, tenant_memberships, brand_memberships, property_memberships, roles, permissions, role_permissions, membership_roles, invitations, auth_events.
- **Platform operations:** platform_admin_roles, support_sessions, impersonation_audit_events, feature_flags, platform_module_catalogue, security_events.
- **Subscription/branding:** plans, subscriptions, subscription_entitlements, subscription_payment_records, trial_records, tenant_domains, tenant_branding, brands, properties, property_branding, tenant_module_settings, brand_module_settings, property_module_settings.
- **Property structure:** buildings, floors, spaces, rooms, room_amenities, bathrooms, kitchens, dining_areas, facilities, facility_access_rules.
- **Inventory/assets:** beds, bed_berths, lockers, locker_assignments, asset_categories, assets, asset_locations, asset_components, asset_condition_events, asset_status_events, asset_documents, asset_warranties, asset_service_records, asset_inspections, maintenance_schedules.
- **Resident accommodation (tenant-scoped):** enquiries, applications, bookings, resident_business_profiles, resident_stays, bed_assignments, resident_documents, check_in_events, check_out_events, room_transfer_events, resident_status_history, resident_incidents.
- **Global resident identity (platform-controlled):** resident_identities, resident_contacts, resident_accounts, identity_verifications, identity_link_requests, identity_merge_cases. These records require a separate access boundary; tenant admins must not search or enumerate the global identity directory.
- **Cross-business references (controlled disclosure):** resident_reference_requests, resident_reference_items, resident_reference_disputes, resident_reference_disclosures and reference_access_events. These are not general cross-tenant joins; only approved, resident-authorised disclosure payloads may cross tenant boundaries.
- **Localization:** platform_supported_locales, tenant_locale_settings, brand_locale_settings, property_locale_settings and user_locale_preferences (or equivalent configuration fields where normalised tables are not justified). Store BCP 47 locale codes; never store translated enum labels as canonical state.
- **Finance:** billing_accounts, charge_definitions, invoices, invoice_lines, payment_records, payment_allocations, financial_adjustments, refund_records, expenses, supplier_records, financial_audit_events.
- **Food:** meal_menus, menu_templates, meal_slots, meal_preferences, meal_subscriptions, meal_attendance, recipes, ingredients, kitchen_stock, stock_movements, purchase_orders, suppliers, food_cost_records, wastage_records.
- **Workforce/housekeeping:** staff_profiles, employment_records, staff_property_assignments, attendance_records, shifts, leave_records, salary_records, payroll_calculations, staff_tasks, cleaning_schedules, cleaning_task_occurrences, cleaning_checklists, cleaning_feedback.
- **Maintenance/utility:** maintenance_requests, maintenance_assignments, maintenance_expenses, spare_parts, vendor_records, preventive_schedules, utility_meters, utility_readings, utility_bills, generator_runtime_records, fuel_readings.
- **Communication/community:** announcements, conversations, conversation_members, messages, message_receipts, notification_preferences, notification_outbox, notification_delivery_events, community_posts, events, polls, poll_responses, lost_found_posts, community_groups, marketplace_listings, moderation_reports, moderation_actions.
- **Visitors/parking/laundry:** visitor_logs, visitor_approvals, visitor_passes, deliveries, parking_slots, vehicle_records, parking_allocations, ev_charging_records, laundry_requests, laundry_items, laundry_batches, laundry_claims.
- **Reporting/audit:** audit_logs, report_definitions, report_runs, scheduled_reports, analytics_snapshots, forecast_runs, export_jobs.
- **File storage:** stored_files, file_upload_attempts, file_access_events, file_retention_events, file_deletion_jobs, storage_migration_jobs, storage_backup_manifests.

Entity names are conceptual. Avoid creating every table in one migration; validate module boundaries and workflows first.

## 🗄️ 3. Non-negotiable data rules

### 🔐 Global resident identity and tenant boundaries

A resident may have one platform-level identity while each accommodation business retains its own tenant-scoped resident profile, stay, billing, incident and document records. The global identity is not a cross-tenant search API. Use opaque internal identifiers, narrowly scoped identity-linking workflows and explicit authorisation. Never let a tenant infer another tenant's relationship with a person. A cross-business reference is a separately consented, reviewed and audited disclosure object containing only approved fields; it must not expose source-tenant tables or private notes. See [Resident Management and Identity](modules/RESIDENT_MANAGEMENT_AND_IDENTITY.md).

### 👥 Tenant integrity

Tenant-owned tables carry `tenant_id` or have an explicitly protected tenant-owned parent. Unique keys include tenant scope where appropriate. Foreign keys must prevent cross-tenant relationships. Brand/property relationships must also be validated. Privileged cross-tenant actions are explicit and audited.

### 🗄️ Hybrid database placement

A protected tenant registry maps tenant ID to shared or dedicated database placement. Registry access is platform-controlled. Never accept database routing information from clients. Shared mode uses RLS and tenant-scoped constraints. Dedicated mode still applies application authorization. Migrations, backups, restore, exports and cross-placement moves must be tenant-aware.

### ✨ Bed occupancy

Bed states: Available, Reserved, Occupied, Maintenance and Blocked. Prevent overlapping active assignments using database constraints where feasible plus transactional application logic. Room transfer closes the prior assignment and creates a new one atomically. Preserve history.

### ✨ Money

Store INR as integer paise, never floating point. Keep currency explicit. Financial events are auditable. Corrections use adjustment/reversal records. Payment references need uniqueness and idempotency. A payment record and its invoice allocation are distinct.

### ✨ Time

Store instants in UTC using `timestamptz`. Keep property timezone as an IANA timezone; initial default is `Asia/Kolkata`. Define billing dates and local business dates explicitly.

### 🌐 Localization

Store locale preferences as validated BCP 47 codes. Keep platform/business/brand/property language configuration separate from each user's preferred locale. Locale affects presentation only; it must not alter canonical names, addresses, enum values, money, timestamps or original user-generated content. See [Internationalization and Localization](modules/INTERNATIONALIZATION.md).

### 👥 User-generated content

Preserve original messages. Store optional translations separately with language/provenance. Keep private complaints separate from public room discussions and enforce visibility in every query.

### 🍽️ Food and housekeeping

Enforce one valid meal preference per eligible resident/slot/date. Store cleaning schedule, task occurrence, assignment, checklist and feedback separately. Support daily, weekly, on-request and checkout cleaning, including pause/skip preferences.

## 🗄️ 4. File metadata model

Binary objects live in a storage adapter; PostgreSQL stores metadata and ownership. Proposed `stored_files` attributes:

- id, tenant_id, nullable property_id only for tenant-wide/platform-owned content.
- storage_provider, storage_key (opaque generated locator; not a public URL).
- original_filename (sanitised display value), detected_media_type, declared_media_type.
- byte_size, checksum_algorithm, checksum.
- category, sensitivity, owner_type, owner_id.
- uploaded_by_user_id, status, created_at, verified_at, deleted_at.
- optional retention_class, retention_expires_at and legal_hold flag/reference.

Use a controlled status lifecycle such as pending, quarantined, available, rejected, deletion_pending, deleted and failed. Validate the owner record's tenant/property scope before linking. Do not store absolute local paths or provider credentials in metadata.

Related records: file_upload_attempts, file_access_events, file_retention_events, file_deletion_jobs, storage_migration_jobs and storage_backup_manifests. A storage key is not an authorization token.

See [FILE_STORAGE.md](FILE_STORAGE.md) for lifecycle, access, validation, retention, backup, migration and testing requirements.

## 🏗️ 5. Reporting and realtime data

Reports should be derived from authorised transactional data or purpose-built snapshots/materialised views. Snapshots must record tenant/property scope, source time window and generation time. Never create an unscoped aggregate that leaks other tenants.

Messages and durable notifications belong in PostgreSQL. Realtime Socket.IO events are delivery signals; clients can recover missed events from persisted records. Use outbox/delivery records and idempotency for retries.

## ✨ 6. Suggested implementation sequence

1. Tenant, brand, user, membership and role.
2. Property and property membership.
3. Building, floor, room and bed.
4. Global resident identity foundation, tenant-scoped resident profile and stay/bed assignment.
5. Audit foundation.
6. Billing account, invoice, payment and allocation.
7. File metadata and private storage foundation.
8. Core operational modules.
9. Reports, realtime and advanced workflows.

Validate workflows before generating a large first migration.

## 🗄️ 7. Physical property and equipment modelling

- Rooms and spaces are not beds; beds/berths are separately allocatable. A bunk bed has independently allocatable upper/lower berths.
- Store room, bed-frame and mattress dimensions separately with explicit units. Permit custom measurements; reference mattress sizes are in [FACILITIES_EQUIPMENT.md](FACILITIES_EQUIPMENT.md) and are not enforced standards.
- Lockers and wardrobes have independent assignments and handover history; never store lock PINs or master credentials in plaintext.
- A facility is a space or service area (kitchen, gym, laundry, lounge); assets are equipment located within or serving that facility.
- Model assets with category/type, make/model, serial or asset tag, nameplate specifications, tenant/property/floor/room location, parent-child links, condition, operational status, warranty, manuals, service/inspection history and retirement history.
- Use quantity-based inventory for low-value bulk items and individual asset records where maintenance, warranty, safety or assignment history matters.
- Support shared assets serving multiple rooms, such as central hot-water plants, water pumps and generators.
- Use typed fields or structured specifications with explicit units; do not store mixed units in unlabelled free-text fields. Keep unknown values nullable rather than guessing.


## 🧭 Detailed decision and module specifications

This document is a cross-cutting summary. The authoritative detailed decisions are maintained separately under [docs/decisions/](decisions/README.md), and each product capability has its own specification under [docs/modules/](modules/README.md). Consult the [Product Decision Register](PRODUCT_DECISIONS.md) for confirmed/deferred/open status. Avoid duplicating detailed module workflows here; update the focused specification first when scope changes.
